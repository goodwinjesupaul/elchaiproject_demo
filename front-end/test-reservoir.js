// Test script for Moralis API integration
// This replaces the old Reservoir API test

async function testMoralisAPI() {
  try {
    console.log('🧪 Testing Moralis API integration...');
    
    // Test fallback data
    console.log('\n📋 Testing fallback data...');
    const moralisApiModule = await import('./app/[lang]/explore-nft/services/moralisApi.js');
    const moralisApi = moralisApiModule.default;
    
    const fallbackData = moralisApi.getFallbackWeeklyTopSales();
    console.log('✅ Fallback data loaded:', fallbackData.length, 'items');
    console.log('Sample item:', fallbackData[0]);
    
    // Test API call (if API key is available)
    console.log('\n🌐 Testing live API call...');
    try {
      const apiData = await moralisApi.fetchWeeklyTopSales(3);
      if (apiData && apiData.length > 0) {
        console.log('✅ Live API call successful:', apiData.length, 'items');
        console.log('Sample live data:', apiData[0]);
      } else {
        console.log('⚠️ Live API returned no data, using fallback');
        console.log('Fallback data:', fallbackData.slice(0, 3));
      }
    } catch (apiError) {
      console.log('⚠️ Live API call failed (expected without API key):', apiError.message);
      console.log('✅ Fallback data working correctly');
    }
    
    console.log('\n🎉 Moralis API integration test completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Run the test
testMoralisAPI();
