import { NextResponse } from "next/server";

// Mock API route - not used when production API is configured
// The app now connects to https://profootball.srv883830.hstgr.cloud

export async function GET() {
  return NextResponse.json(
    {
      error:
        "This endpoint is not used. The app connects to the production API at https://profootball.srv883830.hstgr.cloud",
    },
    { status: 501 },
  );
}
