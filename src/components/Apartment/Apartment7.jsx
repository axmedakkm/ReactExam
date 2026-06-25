import React from "react";
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

const rows = [
    { label: "Real estate advertising", complete: true, partial: true },
    { label: "Search for tenants", complete: true, partial: true },
    { label: "Conclusion of a lease agreement", complete: true, partial: true },
    { label: "Getting paid", complete: true, partial: true },
    { label: "Key handover", complete: true, partial: true },
    { label: "Payment processing", complete: true, partial: true },
    { label: "Dealing with repair requests", complete: true, partial: true },
    { label: "DEWA connection (electricity/water)", complete: true, partial: true },
    { label: "Registration of the rental agreement Ejari", complete: true, partial: true },
    { label: "Separate administrator", complete: true, partial: true },
    { label: "Detailed inspection of the object", complete: false, partial: true },
    { label: "Property preparation before arrival", complete: false, partial: true },
    { label: "Reporting", complete: false, partial: true },
    { label: "Repair Request Management", complete: false, partial: true },
    { label: "Repair management", complete: false, partial: true },
];

export default function Apartment7() {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 3,
                py: 8,
            }}
        >
            <TableContainer sx={{ maxWidth: 720, width: "100%" }}>
                <Table sx={{ borderCollapse: "separate", borderSpacing: "0 2px" }}>
                    <TableHead>
                        <TableRow>
                            <TableCell
                                sx={{
                                    bgcolor: "#f3cc4a",
                                    color: "#1f1f1f",
                                    fontWeight: 600,
                                    fontSize: 13,
                                    border: "none",
                                    borderRadius: "6px 0 0 6px",
                                    py: 2,
                                }}
                            >
                                Included in the package
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    bgcolor: "#f3cc4a",
                                    color: "#1f1f1f",
                                    fontWeight: 600,
                                    fontSize: 13,
                                    border: "none",
                                    py: 2,
                                }}
                            >
                                Complete management
                            </TableCell>
                            <TableCell
                                align="center"
                                sx={{
                                    bgcolor: "#f3cc4a",
                                    color: "#1f1f1f",
                                    fontWeight: 600,
                                    fontSize: 13,
                                    border: "none",
                                    borderRadius: "0 6px 6px 0",
                                    py: 2,
                                }}
                            >
                                Partial control
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {rows.map((row, i) => (
                            <TableRow key={row.label}>
                                <TableCell
                                    sx={{
                                        bgcolor: i % 2 === 0 ? "#3a3a3a" : "#2c2c2c",
                                        color: "#f0eee9",
                                        fontWeight: 600,
                                        fontSize: 13.5,
                                        border: "none",
                                        borderRadius: "6px 0 0 6px",
                                    }}
                                >
                                    {row.label}
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{
                                        bgcolor: i % 2 === 0 ? "#3a3a3a" : "#2c2c2c",
                                        border: "none",
                                    }}
                                >
                                    {row.complete && (
                                        <CheckIcon sx={{ color: "#f3cc4a", fontSize: 18 }} />
                                    )}
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{
                                        bgcolor: i % 2 === 0 ? "#3a3a3a" : "#2c2c2c",
                                        border: "none",
                                        borderRadius: "0 6px 6px 0",
                                    }}
                                >
                                    {row.partial && (
                                        <CheckIcon sx={{ color: "#f3cc4a", fontSize: 18 }} />
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}