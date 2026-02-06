import { useEffect, useState } from "react";
import "./Grid.css";
import fields from "../JSON/fields.json";
import TextField from "@mui/material/TextField";
import {
  Paper,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Table,
  TableBody,
  TablePagination,
  filledInputClasses,
} from "@mui/material";

function Grid() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [fieldsInfo, setFieldsInfo] = useState(fields);

  const columns = [
    { id: "title", label: "Title" },
    { id: "created", label: "Created At" },
    { id: "state", label: "State" },
    { id: "owner", label: "Owner" },
    { id: "category", label: "Category" },
  ];

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  useEffect(()=>{
    const filtered = fields.filter((field) => {
                  return search.toLowerCase() === ""
                    ? field
                    : Object.values(field).some((value) =>
                        String(value)
                          .toLowerCase()
                          .includes(search.toLowerCase()),
                      );
                })
                setFieldsInfo(filtered);
                setPage(0);
  }, [search])
  return (
    <>
      <div className="input-search">
        <TextField
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          className="multi-flexible"
          label="Search List..."
          multiline
          maxRows={4}
          sx={{
            "& .MuiInputBase-input": {
              color: "#c9c9c9",
              fontFamily: "arial",
            },
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "#ffffff",
              },
              "&:hover fieldset": {
                borderColor: "#C2E7D9",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#1976d2",
              },
            },
            "& .MuiInputLabel-root": {
              color: "#ffffff45",
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "#1976d2",
            },
          }}
        />
      </div>

      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {columns.map((column) => {
                  return (
                    <TableCell
                      key={column.id}
                      style={{
                        textAlign: "center",
                        fontSize: "clamp(0.8rem, 3vw, 1.1rem)",
                        backgroundColor: "black",
                        color: "white",
                        border: "1px solid grey",
                      }}
                    >
                      {column.label}
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {fieldsInfo
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((field) => {
                  return (
                    <TableRow hover key={field.title}>
                      {columns.map((column) => {
                        const value = field[column.id];
                        return (
                          <TableCell key={column.id} align={"center"}>
                            {value}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          labelRowsPerPage=""
          rowsPerPageOptions={[]}
          component="div"
          count={fieldsInfo.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handlePageChange}
        />
      </Paper>
      {/* <div className="info-list">{infoList(fields)}</div> */}
    </>
  );
}

export default Grid;
