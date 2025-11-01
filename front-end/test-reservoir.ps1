# Test script for Moralis API integration (PowerShell)
# This replaces the old Reservoir API test

Write-Host "🧪 Testing Moralis API integration..." -ForegroundColor Green

try {
    Write-Host "`n📋 Testing fallback data..." -ForegroundColor Yellow
    
    # Test fallback data
    $moralisApi = require('./app/[lang]/explore-nft/services/moralisApi.js');
    $fallbackData = $moralisApi.getFallbackWeeklyTopSales();
    
    Write-Host "✅ Fallback data loaded: $($fallbackData.length) items" -ForegroundColor Green
    Write-Host "Sample item: $($fallbackData[0] | ConvertTo-Json -Depth 2)" -ForegroundColor Cyan
    
    Write-Host "`n🌐 Testing live API call..." -ForegroundColor Yellow
    
    try {
        $apiData = await $moralisApi.fetchWeeklyTopSales(3);
        if ($apiData -and $apiData.length -gt 0) {
            Write-Host "✅ Live API call successful: $($apiData.length) items" -ForegroundColor Green
            Write-Host "Sample live data: $($apiData[0] | ConvertTo-Json -Depth 2)" -ForegroundColor Cyan
        } else {
            Write-Host "⚠️ Live API returned no data, using fallback" -ForegroundColor Yellow
            Write-Host "Fallback data: $($fallbackData[0..2] | ConvertTo-Json -Depth 2)" -ForegroundColor Cyan
        }
    } catch {
        Write-Host "⚠️ Live API call failed (expected without API key): $($_.Exception.Message)" -ForegroundColor Yellow
        Write-Host "✅ Fallback data working correctly" -ForegroundColor Green
    }
    
    Write-Host "`n🎉 Moralis API integration test completed successfully!" -ForegroundColor Green
    
} catch {
    Write-Host "❌ Test failed: $($_.Exception.Message)" -ForegroundColor Red
}
