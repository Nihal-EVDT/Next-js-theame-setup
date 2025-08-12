import React, { useState } from 'react'

import moment from 'moment'

import { TableCell, TableRow, IconButton, Menu, MenuItem } from '@mui/material'

import { Icon } from '@iconify/react'

import CustomChip from '@/@core/components/mui/Chip'
import type { Staff } from '@/redux/slice/staff'

interface StaffTableRowProps {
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

export default function StaffTableRow({ row, index, query, onEditRow, onViewRow }: StaffTableRowProps) {
  const { page, limit } = query
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  // const [isDisabled, setIsdisabled] = useState(false)

  // const userData = JSON.parse(localStorage.getItem('userData') || '{}')

  // const isSuperAdmin = userData?.user?.isSuperAdmin

  // useEffect(() => {
  //   const superAdminRegex = /^super\s*admin$/i

  //   if (superAdminRegex.test(row?.role)) {
  //     setIsdisabled(true)
  //   }
  // }, [row?.role, setIsdisabled])

  // const router = useRouter()

  // const dispatch = useDispatch<AppDispatch>()

  // const { isLoading } = useSelector((state: RootState) => state.staff)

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

              // disabled={isDisabled && !isSuperAdmin}
            >
              Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleCloseMenu()
                onViewRow()
              }}

              // disabled={isDisabled && !isSuperAdmin}
            >
              View
            </MenuItem>{' '}
            <MenuItem
              onClick={() => {
                handleCloseMenu()

                // onEdit(row?._id)
              }}

              // disabled={isDisabled && !isSuperAdmin}
            >
              Delete
            </MenuItem>
          </Menu>
        </TableCell>
        <TableCell>{(page - 1) * limit + (index + 1)}</TableCell>
        <TableCell>{row?.name ? row?.name.toUpperCase() : '-'}</TableCell>

        <TableCell>{row?.email || '-'}</TableCell>
        <TableCell sx={{ textTransform: 'capitalize', ml: 2 }}>{row?.phone || '-'}</TableCell>
        <TableCell sx={{ textTransform: 'capitalize', ml: 2 }}>
          <CustomChip label={row?.role || '-'} variant='tonal' color={row?.status ? 'success' : 'error'}></CustomChip>
        </TableCell>

        <TableCell>
          <CustomChip label='Active' variant='tonal' color={row?.status ? 'success' : 'error'}></CustomChip>
        </TableCell>
        <TableCell>{row?.createdBy || '-'}</TableCell>
        <TableCell>{moment.utc(row?.createdAt).format('DD MMM YYYY') || '-'}</TableCell>
      </TableRow>
    </>
  )
}
