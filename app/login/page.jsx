import Link from "next/link";

import Card from "../../component/ui/Card";
import Input from "../../component/ui/Input";
import Button from "../../component/ui/Button";

export default function LoginPage() {
  return (
    <main  className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4">
      <Card>
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Login to your Genesis AI account
        </p>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>

            <Input
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>

            <Input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <Button>
            Login
          </Button>

         <p className="text-center text-gray-600">
  Don't have an account?{" "}
  <Link
    href="/register"
    className="text-blue-600 font-medium hover:underline"
  >
    Register
  </Link>
</p>
        </div>
      </Card>
    </main>
  );
}