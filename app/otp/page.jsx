import Link from "next/link";
import Card from "../../component/ui/Card";
import Input from "../../component/ui/Input";
import Button from "../../component/ui/Button";

export default function OTPPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4">
      <Card>
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Verify OTP
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Enter the verification code sent to your email
        </p>

        <div className="space-y-5">

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              OTP
            </label>

            <Input
              type="text"
              placeholder="Enter 6-digit OTP"
            />
          </div>

          <Button>
            Verify OTP
          </Button>

          <p className="text-center text-gray-600">
            Didn't receive the code?{" "}
            <button className="text-blue-600 font-medium hover:underline">
              Resend OTP
            </button>
          </p>

          <p className="text-center">
            <Link
              href="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Back to Login
            </Link>
          </p>

        </div>
      </Card>
    </main>
  );
}