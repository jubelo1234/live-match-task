import { NextResponse } from "next/server";

// Mock API route - not used when production API is configured
// The app now connects to https://profootball.srv883830.hstgr.cloud
// Chat is handled entirely via Socket.IO

export async function GET() {
  return NextResponse.json(
    {
      error:
        "Chat is handled via Socket.IO. Connect to wss://profootball.srv883830.hstgr.cloud",
    },
    { status: 501 },
  );
}

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Chat is handled via Socket.IO. Connect to wss://profootball.srv883830.hstgr.cloud",
    },
    { status: 501 },
  );
}
