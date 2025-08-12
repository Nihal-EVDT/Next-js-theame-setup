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

import type { AppDispatch, RootState } from '@/redux/store'
import Scrollbar from '@/components/custom/scrollbar'
import { getAllHostelCategoryAsync } from '@/redux/service/hostelCategory'
import HostelCategoryTableRow from './hostelCategoryTableRow'
import type { HostelCategory } from '@/redux/slice/hostelCategory'

const TABLE_HEAD = [
  { id: 'action', label: 'Action', align: 'left' },
  { id: 'sno', label: 'S.No', align: 'left' },
  { id: 'name', label: 'Name', align: 'left' },
  { id: 'createdBy', label: 'Created By', align: 'left' },
  { id: 'createdAt', label: 'Created At', align: 'left' }
]

interface QueryParams {
  page: number
  limit: number
  search?: string
}

const HostelCategoryList = () => {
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

  const { hostelCategoryList, isLoading, count } = useSelector((state: RootState) => state.hostelCategory)

  const isNotFound = !hostelCategoryList.length && !!query?.search

  const handleRowsPerPageChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const newLimit = parseInt(event.target.value as string, 10)

    setQuery(prevQuery => ({ ...prevQuery, page: 1, limit: newLimit }))
  }

  const handleResetFilter = () => {
    setQuery({ page: 1, limit: Number(limit), search: '' })
  }

  useEffect(() => {
    handleResetFilter()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleEditRow = (row: HostelCategory) => {
    const query = new URLSearchParams({
      id: row?._id ?? '',
      type: 'edit'
    }).toString()

    router.push(`/dashboard/master/hostel-category/edit?${query}`)
  }

  const handleViewRow = (row: HostelCategory) => {
    const query = new URLSearchParams({
      id: row?._id ?? '',
      type: 'view'
    }).toString()

    router.push(`/dashboard/master/hostel-category/edit?${query}`)
  }

  const handlePageChange = (newPage: number) => {
    setQuery(p => ({
      ...p,
      page: newPage + 1
    }))
  }

  useEffect(() => {
    dispatch(getAllHostelCategoryAsync(query))
  }, [dispatch, query])

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Hostel Category Lists'
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Hostel Category', href: '/role' }
        ]}
        action={
          <Button variant='contained' onClick={() => router.push('/dashboard/master/hostel-category/create')}>
            Add New
          </Button>
        }
      />

      <Card>
        <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
          <Scrollbar>
            <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
              <TableHeadCustom
                order={order}
                orderBy={orderBy}
                headLabel={TABLE_HEAD}
                rowCount={hostelCategoryList.length}
                numSelected={selected.length}

                // onSort={onSort}
              />

              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={TABLE_HEAD.length} align='center'>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : (
                  <>
                    {hostelCategoryList.map((row: HostelCategory, index: number) => (
                      <HostelCategoryTableRow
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
              </TableBody>
              {!isLoading && hostelCategoryList?.length == 0 && (
                <TableNoData isNotFound={isNotFound} isLoading={isLoading} />
              )}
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

export default HostelCategoryList
