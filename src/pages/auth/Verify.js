import { useSelector } from "react-redux";
import VerifyForm from "../../sections/auth/VerifyForm";
import { Stack, Typography } from "@mui/material";

// ----------------------------------------------------------------------

export default function VerifyPage() {
  const { email } = useSelector((state) => state.auth);

  return (
    <>
      <Stack spacing={2} sx={{ mb: 5, position: "relative" }}>
        <Typography variant="h4">Please verify your OTP</Typography>

        <Typography sx={{ color: "text.secondary" }}>
          Sent to email: {email || "your registered email"}
        </Typography>
      </Stack>

      <VerifyForm />
    </>
  );
}
