import { Box, CircularProgress, TableCell, TableRow } from '@mui/material'

import EmptyContent from './EmptyContent'

interface TableNoDataProps {
  isNotFound: boolean
  isLoading: boolean
}

const TableNoData: React.FC<TableNoDataProps> = ({ isNotFound, isLoading }) => {
  return (
    <TableRow>
      <TableCell colSpan={12} sx={{ p: 0 }}>
        {isLoading ? (
          <Box
            sx={{
              height: '20vh',
              width: '100%',
              display: 'flex',
              justifyContent: 'center', // Center horizontally
              alignItems: 'center', // Center vertically
            }}
          >
            <CircularProgress color="primary" />
          </Box>
        ) : isNotFound ? (
          <EmptyContent
            title="No Data"
            sx={{
              '& span.MuiBox-root': { height: 160 },
            }}
          />
        ) : null}
      </TableCell>
    </TableRow>
  )
}

export default TableNoData
