# Simple PowerShell test script for Reservoir API integration
# Run this with: .\test-simple.ps1

Write-Host "🧪 Testing Reservoir API Integration..." -ForegroundColor Cyan
Write-Host ""

Write-Host "1️⃣ Testing basic functionality..." -ForegroundColor Yellow

try {
    # Test if Node.js is available
    $nodeVersion = node --version
    Write-Host "✅ Node.js available: $nodeVersion" -ForegroundColor Green
    
    # Test if we can run a simple Node.js command
    $testResult = node -e "console.log('Node.js is working!')"
    Write-Host "✅ Node.js execution test passed" -ForegroundColor Green
    
} catch {
    Write-Host "❌ Node.js test failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "💡 Make sure Node.js is installed and in your PATH" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "2️⃣ Testing simple data structure..." -ForegroundColor Yellow

try {
    # Create a simple test object
    $testData = @{
        id = "test-1"
        price = "25.5"
        currency = "ETH"
        timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        contract = "0x1234567890abcdef"
        tokenId = "9999"
        name = "Test NFT #9999"
        image = "https://example.com/image.jpg"
        collection = @{
            name = "Test Collection"
            slug = "test-collection"
            image = "https://example.com/collection.jpg"
        }
    }
    
    Write-Host "✅ Data structure test passed" -ForegroundColor Green
    Write-Host "Sample data created successfully" -ForegroundColor White
    
} catch {
    Write-Host "❌ Data structure test failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "🎉 Basic tests completed!" -ForegroundColor Green
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "   - Start the dev server: npm run dev" -ForegroundColor White
Write-Host "   - Visit your explore-nft page to see the Weekly Top Sales component" -ForegroundColor White
Write-Host "   - The component will show fallback data initially" -ForegroundColor White
Write-Host "   - Add Reservoir API key to .env.local for real data" -ForegroundColor White
Write-Host ""
Write-Host "💡 To start the dev server, run:" -ForegroundColor Yellow
Write-Host "   npm run dev" -ForegroundColor White
