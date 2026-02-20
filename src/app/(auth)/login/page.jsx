"use client";

import { Card, Label, TextInput, Button, Checkbox } from "flowbite-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  // UI only: after click login go dashboard
  const handleLogin = (e) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="text-sm text-gray-500">
            Login to access your dashboard
          </p>
        </div>

        <form className="mt-4 flex flex-col gap-4" onSubmit={handleLogin}>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email" value="Email" />
            </div>
            <TextInput id="email" type="email" placeholder="name@email.com" required />
          </div>

          <div>
            <div className="mb-2 block">
              <Label htmlFor="password" value="Password" />
            </div>
            <TextInput id="password" type="password" placeholder="••••••••" required />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember">Remember me</Label>
            </div>

            <button type="button" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </button>
          </div>

          <Button type="submit">Login</Button>

          <p className="text-center text-sm text-gray-500">
            Don’t have an account?{" "}
            <span className="text-blue-600 hover:underline cursor-pointer">
              Contact Admin
            </span>
          </p>
        </form>
      </Card>
    </div>
  );
}