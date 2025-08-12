import React, { useState } from 'react'

import moment from 'moment'

import { TableCell, TableRow, IconButton, Menu, MenuItem } from '@mui/material'

import { Icon } from '@iconify/react'

import type { Staff } from '@/redux/slice/staff'

interface HostelCategoryTableRowProps {
  row: Staff
  index: number
  query: QueryProps
  onEditRow: () => void
  onViewRow: () => void // Used to view leaves
}

interface QueryProps {
  page: number
  limit: number
}

export default function HostelCategoryTableRow({
  row,
  index,
  query,
  onEditRow,
  onViewRow
}: HostelCategoryTableRowProps) {
  const { page, limit } = query
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation()
    setAnchorEl(event.currentTarget)
  }

  const handleCloseMenu = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <TableRow>
        <TableCell>
          <IconButton onClick={handleOpenMenu}>
            <Icon icon='mdi:dots-vertical' />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu}>
            <MenuItem
              onClick={() => {
                handleCloseMenu()
                onEditRow()
              }}
            >
              Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleCloseMenu()
                onViewRow()
              }}
            >
              View
            </MenuItem>{' '}
            <MenuItem
              onClick={() => {
                handleCloseMenu()

                // onEdit(row?._id)
              }}
            >
              Delete
            </MenuItem>
          </Menu>
        </TableCell>
        <TableCell>{(page - 1) * limit + (index + 1)}</TableCell>
        <TableCell>{row?.name ? row?.name.toUpperCase() : '-'}</TableCell>
        <TableCell>{row?.createdBy || '-'}</TableCell>
        <TableCell>{moment.utc(row?.createdAt).format('DD MMM YYYY') || '-'}</TableCell>
      </TableRow>
    </>
  )
}
