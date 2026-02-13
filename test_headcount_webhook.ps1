# Filename: test_headcount_webhook.ps1
# Description: Sends a sample POST request to the n8n 'headcount' webhook.
# Run this file in PowerShell: .\test_headcount_webhook.ps1

# --- Configuration ---
# NOTE: Ensure your n8n workflow is ACTIVE!
$n8nUrl = "http://localhost:5678/webhook-test/headcount"

# --- Sample Headcount Data ---
# Use data that will trigger the 'Check if Crowded' node (Count > Capacity * 0.8)
$templeCapacity = 5000
$count = 4500  # 4500 is > 80% of 5000 (which is 4000)

$body = @{
    templeName       = "Somnath Temple"
    templeId         = "68d681baa3ef56547d950cdf" # Somnath Temple ID
    count            = $count
    capacity         = $templeCapacity
    staffName        = "Staff Tester"
    location         = "West Gate"
    notes            = "Initial high crowd reported at entrance."
    # The workflow also expects occupancyPercentage, which we calculate dynamically for the alert message
    occupancyPercentage = [math]::Round(($count / $templeCapacity) * 100, 2)
}

# --- Headers ---
$headers = @{
    "Content-Type" = "application/json"
}

# --- Execution ---
Write-Host "Sending Headcount to n8n Webhook..."
Write-Host "URL: $n8nUrl"
Write-Host "Count: $($body.count) (Capacity: $($body.capacity))"
Write-Host "----------------------------------------"

try {
    # Convert the PowerShell object to JSON and execute the POST request
    $response = Invoke-RestMethod -Uri $n8nUrl -Method POST -Headers $headers -Body ($body | ConvertTo-Json)
    
    Write-Host "✅ Webhook SUCCESSFUL!" -ForegroundColor Green
    Write-Host "Response:"
    $response | ConvertTo-Json -Depth 5
    
}
catch {
    Write-Host "❌ Webhook FAILED!" -ForegroundColor Red
    Write-Host "Error Details (Check n8n Executions Tab for full trace):"
    $_.Exception.Response.StatusCode
    $_.Exception.Message
}

Write-Host "----------------------------------------"