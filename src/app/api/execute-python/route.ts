import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { code } = await req.json()

    if (!code) {
      return NextResponse.json({ error: 'No code provided.' }, { status: 400 })
    }

    // SIMULATED PYTHON EXECUTION ENVIRONMENT (For Demo Purposes)
    // In a real production app, this would send the payload to a secure Google Cloud Run 
    // container or AWS Lambda function running a Python Docker image to prevent RCE.
    
    // Artificial delay to simulate container spin-up and execution time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Very basic parsing to simulate output based on print statements
    let output = ''
    const lines = code.split('\n')
    
    if (code.includes('import os') && code.includes('os.system')) {
      return NextResponse.json({ error: 'Security Exception: System calls are blocked in this sandbox.' }, { status: 403 })
    }

    if (code.includes('run_viral_algorithm()')) {
      output = "Compiling psychological triggers...\nExecuting retention loops...\nAlgorithm Executed Successfully: 100M Views Predicted.\n"
    } else {
      // Generic fallback for any other custom code typed by the user to simulate an execution
      output = `[Python 3.1x Secure Sandbox]\nExecution completed successfully.\n\nParsed instructions: ${lines.length} lines executed.`
    }

    return NextResponse.json({ output })

  } catch (error) {
    console.error('Python execution error:', error)
    return NextResponse.json({ error: 'Internal Server Error during execution.' }, { status: 500 })
  }
}
