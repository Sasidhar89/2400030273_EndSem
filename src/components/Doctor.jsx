import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Snackbar,
  Alert,
  Divider,
  CardHeader,
  Chip,
  CardActions,
  IconButton,
  Dialog,
  DialogTitle,
  DialogActions,
  Avatar,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

// ================== CUSTOM THEME ==================
const theme = createTheme({
  palette: {
    background: { default: "#eef3f8" }, // professional background tone
    primary: { main: "#1565c0" }, // rich medical blue
    secondary: { main: "#0288d1" },
    success: { main: "#43a047" },
  },
  typography: {
    fontFamily: "Inter, Roboto, sans-serif",
    h5: { fontWeight: 600, color: "#0d47a1" },
    body2: { color: "#455a64" },
  },
});

function Doctor() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    email: "",
    doctor: "",
    department: "",
    date: null,
    time: null,
    visitType: "New",
    notes: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, index: null });

  // Doctors list
  const doctors = [
    { name: "Dr. A. Rao", specialty: "Cardiology", dept: "Cardiology", avatar: "AR" },
    { name: "Dr. Meera Sharma", specialty: "Dermatology", dept: "Dermatology", avatar: "MS" },
    { name: "Dr. Arjun Patel", specialty: "Pediatrics", dept: "Pediatrics", avatar: "AP" },
    { name: "Dr. Kavya Iyer", specialty: "General Medicine", dept: "General Medicine", avatar: "KI" },
  ];

  const validate = () => {
    const newErrors = {};
    if (!form.patientName) newErrors.patientName = "Required";
    if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Enter 10-digit number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.doctor) newErrors.doctor = "Required";
    if (!form.department) newErrors.department = "Required";
    if (!form.date) newErrors.date = "Required";
    if (!form.time) newErrors.time = "Required";
    if (!form.consent) newErrors.consent = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setAppointments([...appointments, { ...form, status: "Booked" }]);
    setForm({
      patientName: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
    setSnackbar(true);
  };

  const handleReset = () => {
    setForm({
      patientName: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
    setErrors({});
  };

  const handleDoctorSelect = (value) => {
    const selected = doctors.find((d) => d.name === value);
    setForm({
      ...form,
      doctor: value,
      department: selected ? selected.dept : "",
    });
  };

  const handleDelete = (index) => {
    const updated = [...appointments];
    updated.splice(index, 1);
    setAppointments(updated);
    setDeleteDialog({ open: false, index: null });
  };

  const isSubmitDisabled =
    !form.patientName ||
    !form.phone ||
    !form.doctor ||
    !form.department ||
    !form.date ||
    !form.time ||
    !form.consent ||
    Object.keys(errors).length > 0;

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 5 }}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Container maxWidth="md">
            <Card
              sx={{
                p: 4,
                mb: 4,
                boxShadow: 6,
                borderRadius: 3,
                background: "linear-gradient(145deg, #ffffff, #f7faff)",
              }}
            >
              <Typography variant="h5" gutterBottom>
                🩺 Book Appointment
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Please fill out the form below to schedule your visit.
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Patient Name"
                      fullWidth
                      value={form.patientName}
                      onChange={(e) =>
                        setForm({ ...form, patientName: e.target.value })
                      }
                      error={!!errors.patientName}
                      helperText={errors.patientName}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Phone Number"
                      fullWidth
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      error={!!errors.phone}
                      helperText={errors.phone}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Email"
                      fullWidth
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      error={!!errors.email}
                      helperText={errors.email}
                    />
                  </Grid>

                  {/* Polished Doctor Selector */}
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth error={!!errors.doctor}>
                      <InputLabel>Doctor</InputLabel>
                      <Select
                        value={form.doctor}
                        label="Doctor"
                        onChange={(e) => handleDoctorSelect(e.target.value)}
                        sx={{
                          bgcolor: "#f0f6fb",
                          py: 1.5,
                          borderRadius: 2,
                          "& .MuiSelect-select": {
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          },
                          "&:hover": {
                            bgcolor: "#e3f2fd",
                          },
                        }}
                        renderValue={(selected) => {
                          const doctor = doctors.find((d) => d.name === selected);
                          return doctor ? (
                            <Box display="flex" alignItems="center" gap={1}>
                              <Avatar
                                sx={{
                                  width: 36,
                                  height: 36,
                                  bgcolor: "primary.main",
                                  color: "white",
                                }}
                              >
                                {doctor.avatar}
                              </Avatar>
                              <Box>
                                <Typography fontWeight={500}>
                                  {doctor.name}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {doctor.specialty}
                                </Typography>
                              </Box>
                            </Box>
                          ) : (
                            selected
                          );
                        }}
                      >
                        {doctors.map((doc, index) => (
                          <MenuItem key={index} value={doc.name}>
                            <ListItemIcon>
                              <Avatar
                                sx={{
                                  bgcolor: "primary.main",
                                  color: "white",
                                  width: 36,
                                  height: 36,
                                }}
                              >
                                {doc.avatar}
                              </Avatar>
                            </ListItemIcon>
                            <ListItemText
                              primary={doc.name}
                              secondary={doc.specialty}
                            />
                          </MenuItem>
                        ))}
                      </Select>
                      <FormHelperText>{errors.doctor}</FormHelperText>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Department"
                      fullWidth
                      value={form.department}
                      InputProps={{
                        startAdornment: (
                          <LocalHospitalIcon
                            color="primary"
                            sx={{ mr: 1 }}
                          />
                        ),
                      }}
                      error={!!errors.department}
                      helperText={errors.department}
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <DatePicker
                      label="Appointment Date"
                      value={form.date}
                      minDate={dayjs()}
                      onChange={(newValue) =>
                        setForm({ ...form, date: newValue })
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.date,
                          helperText: errors.date,
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TimePicker
                      label="Appointment Time"
                      value={form.time}
                      onChange={(newValue) =>
                        setForm({ ...form, time: newValue })
                      }
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.time,
                          helperText: errors.time,
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl>
                      <RadioGroup
                        row
                        value={form.visitType}
                        onChange={(e) =>
                          setForm({ ...form, visitType: e.target.value })
                        }
                      >
                        <FormControlLabel
                          value="New"
                          control={<Radio />}
                          label="New"
                        />
                        <FormControlLabel
                          value="Follow-up"
                          control={<Radio />}
                          label="Follow-up"
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Symptoms / Notes"
                      fullWidth
                      multiline
                      maxRows={4}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      inputProps={{ maxLength: 200 }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={form.consent}
                          onChange={(e) =>
                            setForm({ ...form, consent: e.target.checked })
                          }
                        />
                      }
                      label="I agree to clinic policies"
                    />
                    {errors.consent && (
                      <Typography color="error" variant="body2">
                        {errors.consent}
                      </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={isSubmitDisabled}
                      sx={{
                        mr: 2,
                        px: 4,
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                    >
                      Submit
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleReset}
                      sx={{ px: 4, borderRadius: 2 }}
                    >
                      Reset
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Card>

            <Divider sx={{ mb: 4 }} />

            {/* Appointment Cards */}
            <Grid container spacing={2}>
              {appointments.map((a, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      boxShadow: 4,
                      background: "#ffffff",
                    }}
                  >
                    <CardHeader
                      avatar={<Avatar>{a.doctor.charAt(3)}</Avatar>}
                      title={a.doctor}
                      subheader={a.department}
                    />
                    <CardContent>
                      <Typography variant="h6">
                        {a.date?.format("DD MMM YYYY")} at{" "}
                        {a.time?.format("hh:mm A")}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Patient:</strong> {a.patientName}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Phone:</strong> {a.phone}
                      </Typography>
                      <Chip
                        label={a.visitType}
                        color="primary"
                        size="small"
                        sx={{ mt: 1, mr: 1 }}
                      />
                      <Chip
                        label={a.status}
                        color="success"
                        size="small"
                        sx={{ mt: 1 }}
                      />
                    </CardContent>
                    <CardActions>
                      <IconButton
                        color="error"
                        onClick={() =>
                          setDeleteDialog({ open: true, index })
                        }
                      >
                        <DeleteIcon />
                      </IconButton>
                      <IconButton color="primary" disabled>
                        <EditIcon />
                      </IconButton>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Delete Confirmation */}
            <Dialog
              open={deleteDialog.open}
              onClose={() =>
                setDeleteDialog({ open: false, index: null })
              }
            >
              <DialogTitle>Cancel this appointment?</DialogTitle>
              <DialogActions>
                <Button
                  onClick={() =>
                    setDeleteDialog({ open: false, index: null })
                  }
                >
                  No
                </Button>
                <Button
                  onClick={() => handleDelete(deleteDialog.index)}
                  color="error"
                >
                  Yes, Cancel
                </Button>
              </DialogActions>
            </Dialog>

            <Snackbar
              open={snackbar}
              autoHideDuration={3000}
              onClose={() => setSnackbar(false)}
            >
              <Alert onClose={() => setSnackbar(false)} severity="success">
                Appointment booked successfully!
              </Alert>
            </Snackbar>
          </Container>
        </LocalizationProvider>
      </Box>
    </ThemeProvider>
  );
}

export default Doctor;
