import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  useMediaQuery,
  useTheme,
  TextField,
} from "@mui/material";

interface Props {
  open: boolean;
  handleClose: () => void;
}

export default function RegisterModal({ open, handleClose }: Props) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={handleClose}
      aria-labelledby="responsive-dialog-title"
    >
      <DialogTitle id="responsive-dialog-title">Create Admin</DialogTitle>
      <DialogContent className="flex flex-col justify-center items-center gap-3">
        <TextField
          className="w-100"
          id="username"
          label="Username"
          variant="filled"
        />
        <TextField
          className="w-100"
          type="password"
          id="password"
          label="Password"
          variant="filled"
        />
      </DialogContent>
      <DialogActions>
        <div className="pe-4 pb-4">
          <button className="min-w-30 bg-(--primary) hover:bg-(--primary_hover) rounded text-neutral-50 py-1 px-2 transition duration-300 ease-in-out cursor-pointer">
            <p>Register</p>
          </button>
        </div>
      </DialogActions>
    </Dialog>
  );
}
