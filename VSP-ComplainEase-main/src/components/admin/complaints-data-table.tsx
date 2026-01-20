"use client"

import * as React from "react"
import Link from "next/link"
import { MoreHorizontal } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/status-badge"
import { useComplaints } from "@/hooks/use-complaints"

import type { Complaint, Worker, ComplaintStatus } from "@/lib/types"

export function ComplaintsDataTable({ 
  data, 
  workers 
}: { 
  data: Complaint[], 
  workers: Worker[] 
}) {
  const { updateComplaint } = useComplaints();
  const [isAssignDialogOpen, setAssignDialogOpen] = React.useState(false)
  const [isStatusDialogOpen, setStatusDialogOpen] = React.useState(false)
  const [selectedComplaint, setSelectedComplaint] = React.useState<Complaint | null>(null)
  const [selectedWorkerId, setSelectedWorkerId] = React.useState<string>("")
  const [selectedStatus, setSelectedStatus] = React.useState<ComplaintStatus | "">("")

  const handleOpenAssignDialog = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setSelectedWorkerId(complaint.assignedTo || "");
    setAssignDialogOpen(true);
  }

  const handleOpenStatusDialog = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setSelectedStatus(complaint.status);
    setStatusDialogOpen(true);
  }

  const handleAssignWorker = async () => {
    if (!selectedComplaint || !selectedWorkerId) return;

    const worker = workers.find(w => w.id === selectedWorkerId);
    if (!worker) return;
    
    let newStatus: ComplaintStatus = selectedComplaint.status;
    const newLog = {
        timestamp: new Date().toISOString(),
        status: newStatus,
        notes: `Assigned to ${worker.name}.`
    };

    if (selectedComplaint.status === 'Pending') {
        newStatus = 'In-Progress';
        newLog.status = 'In-Progress';
        newLog.notes = `Complaint assigned to ${worker.name}. Status changed to In-Progress.`;
    }

    const updatedData: Partial<Complaint> = {
        assignedTo: worker.id,
        workerName: worker.name,
        status: newStatus,
        logs: [...selectedComplaint.logs, newLog],
    };

    await updateComplaint(selectedComplaint.id, updatedData);
    setAssignDialogOpen(false);
    setSelectedComplaint(null);
  }

  const handleUpdateStatus = async () => {
    if (!selectedComplaint || !selectedStatus) return;

    const newLog = {
        timestamp: new Date().toISOString(),
        status: selectedStatus as ComplaintStatus,
        notes: `Status updated to ${selectedStatus}.`
    };
    
    const updatedData: Partial<Complaint> = {
        status: selectedStatus as ComplaintStatus,
        logs: [...selectedComplaint.logs, newLog],
    };

    await updateComplaint(selectedComplaint.id, updatedData);
    setStatusDialogOpen(false);
    setSelectedComplaint(null);
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden md:table-cell">
              Assigned Worker
            </TableHead>
            <TableHead className="hidden md:table-cell">
              Created at
            </TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((complaint) => (
            <TableRow key={complaint.id}>
              <TableCell>
                <div className="font-medium">{complaint.userName}</div>
                <div className="hidden text-sm text-muted-foreground md:inline max-w-20 truncate">
                  ID: {complaint.id}
                </div>
              </TableCell>
              <TableCell>
                <StatusBadge status={complaint.status} />
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {complaint.workerName || "Unassigned"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {format(new Date(complaint.createdAt), "PPP")}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      aria-haspopup="true"
                      size="icon"
                      variant="ghost"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <Link href={`/complaints/${complaint.id}`}>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                    </Link>
                    <DropdownMenuItem onSelect={() => handleOpenAssignDialog(complaint)}>
                      Assign Worker
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => handleOpenStatusDialog(complaint)}>
                      Update Status
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={isAssignDialogOpen} onOpenChange={setAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Worker</DialogTitle>
            <DialogDescription>
              Select a worker to assign to complaint {selectedComplaint?.id}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="worker" className="text-right">
                Worker
              </Label>
              <Select onValueChange={setSelectedWorkerId} defaultValue={selectedWorkerId}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a worker" />
                </SelectTrigger>
                <SelectContent>
                  {workers.filter(w => w.isAvailable).map(worker => (
                    <SelectItem key={worker.id} value={worker.id}>
                      {worker.name} ({worker.expertise})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAssignWorker}>Assign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isStatusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Status</DialogTitle>
            <DialogDescription>
              Update the status for complaint {selectedComplaint?.id}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <Select onValueChange={(value) => setSelectedStatus(value as ComplaintStatus)} defaultValue={selectedStatus}>
                 <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="In-Progress">In-Progress</SelectItem>
                  <SelectItem value="Resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateStatus}>Update</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
