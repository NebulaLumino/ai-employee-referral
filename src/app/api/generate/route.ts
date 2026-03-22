import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { jobTitle, sellingPoints, rewardAmount, referralDeadline, referrerName, cultureSnippet } = await req.json();
    if (!jobTitle) return NextResponse.json({ error: "Job title is required." }, { status: 400 });

    const prompt = `You are an HR communications specialist. Generate employee referral request messages that get results.

**Job Title:** ${jobTitle}
**Key Selling Points of the Role:** ${sellingPoints || "What makes this role great?"}
**Referral Reward Amount:** ${rewardAmount || "Incentive for successful referrals"}
**Referral Deadline:** ${referralDeadline || "When the role needs to be filled"}
**Employee Referrer's Name:** ${referrerName || "The person sending the referral"}
**Team Culture Snippet:** ${cultureSnippet || "Brief description of team culture"}

Generate ALL of the following:

### SLACK DM VERSION
Short, punchy message (under 200 words) with:
- Direct hook in first line
- Why this role is worth referring
- Easy CTA to refer
- Tagline or personal touch

### EMAIL VERSION (Detailed)
Full email with:
- Subject line (3 variations)
- Opening paragraph (personal, not corporate)
- Role overview (what makes it great)
- Reward callout
- Easy steps to refer
- Personal sign-off

### TEAM MEETING ANNOUNCEMENT
2-3 sentence version for standups or team meetings

### REFERRAL LINK CTA
Suggested referral link / form URL and surrounding copy

### FOLLOW-UP REMINDER TEMPLATES
Reminder 1 (Day 3 after initial ask)
Reminder 2 (Day 10 — gentle nudge)

### SOCIAL MEDIA POST (LinkedIn)
Shareable post version with hashtag suggestions`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.8 });
    const result = completion.choices[0]?.message?.content || "Failed to generate copy.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
