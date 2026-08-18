import { NextRequest, NextResponse } from 'next/server'

interface FormSubmission {
    companyName: string
    registrationNumber: string
    brandName: string
    productType: string
    website: string
    fullName: string
    phone: string
    email: string
    submittedAt: string
}

// Store submissions in memory (for demo purposes)
// In production, you would save this to a database
const submissions: FormSubmission[] = []

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()

        // Validate required fields
        if (!body.companyName || !body.registrationNumber || !body.email || !body.phone || !body.fullName) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(body.email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            )
        }

        // Validate phone format (basic validation)
        if (body.phone.length < 9) {
            return NextResponse.json(
                { error: 'Invalid phone number' },
                { status: 400 }
            )
        }

        // Create submission object
        const submission: FormSubmission = {
            companyName: body.companyName.trim(),
            registrationNumber: body.registrationNumber.trim(),
            brandName: body.brandName?.trim() || '',
            productType: body.productType?.trim() || '',
            website: body.website?.trim() || '',
            fullName: body.fullName.trim(),
            phone: body.phone.trim(),
            email: body.email.trim(),
            submittedAt: new Date().toISOString()
        }

        // Store in memory (for demo)
        submissions.push(submission)

        // Log to console (in production, send to database)
        console.log('New form submission:', submission)

        // In a real application, you would:
        // 1. Save to database
        // 2. Send confirmation email
        // 3. Send notification to admin

        return NextResponse.json(
            {
                success: true,
                message: 'Form submitted successfully',
                data: submission
            },
            { status: 200 }
        )
    } catch (error) {
        console.error('Form submission error:', error)
        return NextResponse.json(
            { error: 'Failed to submit form' },
            { status: 500 }
        )
    }
}

// Optional: GET endpoint to view submissions (for demo purposes)
export async function GET() {
    return NextResponse.json({
        totalSubmissions: submissions.length,
        submissions: submissions
    })
}
