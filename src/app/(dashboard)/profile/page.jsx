"use client";

import { Card, Label, TextInput, Button } from "flowbite-react";

export default function ProfilePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Profile Settings</h1>
        <p className="text-sm text-gray-500">
          Manage your account information
        </p>
      </div>

      <Card>
        <div className="space-y-4">
          <div>
            <Label value="Full Name" />
            <TextInput defaultValue="Keang JS" />
          </div>

          <div>
            <Label value="Email" />
            <TextInput defaultValue="keang@email.com" />
          </div>

          <Button>Save Changes</Button>
        </div>
      </Card>
    </div>
  );
}