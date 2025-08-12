'use client'
import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import {
  Box,
  Button,
  Card,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow
} from '@mui/material'

import { useDispatch, useSelector } from 'react-redux'

import CustomBreadcrumbs from '@/components/custom/breadcrumbs/CustomBreadcrumbs'
import { TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from '@/@core/components/table'

// import { getStaffAsync } from '@/redux/slices/staffSlice'
import type { AppDispatch, RootState } from '@/redux/store'

// import StaffTableRow from './StaffTableRow'
import { getAllStaffAsync } from '@/redux/service/staff'
import type { Staff } from '@/redux/slice/staff'
import Scrollbar from '@/components/custom/scrollbar'

const TABLE_HEAD = [
  { id: 'action', label: 'Action', align: 'left' },
  { id: 'sno', label: 'S.No', align: 'left' },
  { id: 'name', label: 'Name', align: 'left' },
  { id: 'email', label: 'Email', align: 'left' },
  { id: 'phone', label: 'Phone', align: 'left' },
  { id: 'role', label: 'Role', align: 'left' },
  { id: 'status', label: 'Status', align: 'left' },
  { id: 'createdBy', label: 'Created By', align: 'left' },
  { id: 'createdAt', label: 'Created At', align: 'left' }
]

interface QueryParams {
  page: number
  limit: number
  search?: string
}

const HostelList = () => {
  const {
    dense,
    order,
    orderBy,

    // rowsPerPage,
    selected,

    // setSelected,
    // onSelectRow,

    // onSelectAllRows,
    // onSort,
    onChangeDense

    // onChangePage,
    // onChangeRowsPerPage
  } = useTable()

  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const limit = localStorage.getItem('table-rows-per-page') ?? '10'
  const DEFAULT_QUERY: QueryParams = { page: 1, limit: Number(limit), search: '' }

  const [query, setQuery] = useState<QueryParams>(DEFAULT_QUERY)

  // const [openConfirm, setOpenConfirm] = useState(false)
  // const [isFiltered, setIsFiltered] = useState(false)

  const { staffList, isLoading, count } = useSelector((state: RootState) => state.staff)

  // const denseHeight = dense ? 52 : 72

  const isNotFound = !staffList.length && !!query?.search

  // const handleOpenConfirm = () => setOpenConfirm(true)
  // const handleCloseConfirm = () => setOpenConfirm(false)

  // const handleFilterName = (event: ChangeEvent<HTMLInputElement>) => {
  //   setIsFiltered(true)
  //   setQuery(prev => ({ ...prev, page: 1, search: event.target.value }))
  // }

  // const handleDeleteRow = (id: string) => {
  //   // dispatch(deleteStaff(id))
  //   // enqueueSnackbar('Staff deleted successfully', { variant: 'success' })
  // }

  // const handleDeleteRows = () => {
  //   // dispatch(deleteMultipleStaff(selected))
  //   // setSelected([])
  //   // enqueueSnackbar('Selected Staffs deleted successfully', { variant: 'success' })
  //   // handleCloseConfirm()
  // }

  const handleRowsPerPageChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const newLimit = parseInt(event.target.value as string, 10)

    setQuery(prevQuery => ({ ...prevQuery, page: 1, limit: newLimit }))

    // setRowsPerPage(newLimit)
  }

  const handleResetFilter = () => {
    setQuery({ page: 1, limit: Number(limit), search: '' })

    // setIsFiltered(false)
  }

  useEffect(() => {
    handleResetFilter()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleEditRow = (row: Staff) => {
    const query = new URLSearchParams({
      id: row?._id ?? '',
      type: 'edit'
    }).toString()

    router.push(`/dashboard/master/staff/edit?${query}`)
  }

  const handleViewRow = (row: Staff) => {
    const query = new URLSearchParams({
      id: row?._id ?? '',
      type: 'view'
    }).toString()

    router.push(`/dashboard/master/staff/edit?${query}`)
  }

  const handlePageChange = (newPage: number) => {
    setQuery(p => ({
      ...p,
      page: newPage + 1
    }))
  }

  useEffect(() => {
    dispatch(getAllStaffAsync(query))
  }, [dispatch, query])

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Hostel Lists'
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Hostel', href: '/staff' }
        ]}
        action={
          <Button variant='contained' onClick={() => router.push('/dashboard/hostel/create')}>
            Add New
          </Button>
        }
      />

      <Card>
        {/* <StafffTableToolbar

        // isFiltered={isFiltered}
        // filterName={query?.search ?? ''}
        // onFilterName={handleFilterName}
        // onResetFilter={handleResetFilter}
        /> */}

        <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
          <Scrollbar>
            <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
              <TableHeadCustom
                order={order}
                orderBy={orderBy}
                headLabel={TABLE_HEAD}
                rowCount={staffList.length}
                numSelected={selected.length}

                // onSort={onSort}
              />

              {/* <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={TABLE_HEAD.length} align='center'>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : (
                <>
                  {staffList.map((row: Staff, index: number) => (
                    <StaffTableRow
                      key={row?._id}
                      row={row}
                      query={query}
                      index={index}
                      onEditRow={() => handleEditRow(row)}
                      onViewRow={() => handleViewRow(row)}
                    />
                  ))}
                </>
              )}
            </TableBody> */}
              {/* {!isLoading && staffList?.length == 0 && <TableNoData isNotFound={isNotFound} isLoading={isLoading} />} */}

              <TableNoData isNotFound />
            </Table>
          </Scrollbar>
        </TableContainer>

        <TablePaginationCustom
          totalRows={count}
          pageIndex={query.page - 1}
          pageSize={query.limit}
          onPageChange={handlePageChange}
          handleChangeRowsPerPage={handleRowsPerPageChange}
          dense={dense}
          onChangeDense={onChangeDense}
        />
      </Card>
    </Box>
  )
}

export default HostelList
