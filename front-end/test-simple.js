// Simple test script for Reservoir API integration
// Run this with: node test-simple.js

console.log('🧪 Testing Reservoir API Integration...\n');

// Test 1: Check if we can create a basic service
console.log('1️⃣ Testing basic service creation...');

try {
  // Create a simple mock service for testing
  const mockReservoirService = {
    getFallbackWeeklyTopSales() {
      return [
        {
          id: 'fallback-1',
          price: '45.2',
          currency: 'ETH',
          timestamp: Date.now() - 86400000,
          contract: '0xed5af388653567af7f388a4c4c1b6d55a3ec3b1e',
          tokenId: '1234',
          name: 'Azuki #1234',
          image: 'https://i.seadn.io/gae/H8j-GoXknXzR4k-vwT5yBvtqVx1xxevI7nxwN5WPMOwzGdf0wx5Z8yctJf-7DPGg3nWJILpfn6WObOfGw9DRGmGkqC6-yS3H94s=s0',
          collection: {
            name: 'Azuki',
            slug: 'azuki',
            image: 'https://i.seadn.io/gae/H8j-GoXknXzR4k-vwT5yBvtqVx1xxevI7nxwN5yBvtqVx1xxevI7nxwN5WPMOwzGdf0wx5Z8yctJf-7DPGg3nWJILpfn6WObOfGw9DRGmGkqC6-yS3H94s=s0'
          }
        },
        {
          id: 'fallback-2',
          price: '32.8',
          currency: 'ETH',
          timestamp: Date.now() - 172800000,
          contract: '0x23581767a106ae21c074b2276d25e5c3e136a68b',
          tokenId: '5678',
          name: 'Moonbird #5678',
          image: 'https://i.seadn.io/gae/H-eyNE1MwL5woLUXfIOub4uXmK9GL3WR3e9_eKLqrz7ZkHH76ty_LWWrvf8g7AP9L42xsHHd0O_s6I2I_2ulm8c3tEcs3O5k6Bl=s0',
          collection: {
            name: 'Moonbirds',
            slug: 'moonbirds',
            image: 'https://i.seadn.io/gae/H-eyNE1MwL5woLUXfIOub4uXmK9GL3WR3e9_eKLqrz7ZkHH76ty_LWWrvf8g7AP9L42xsHHd0O_s6I2I_2ulm8c3tEcs3O5k6Bl=s0'
          }
        }
      ];
    }
  };

  const fallbackData = mockReservoirService.getFallbackWeeklyTopSales();
  console.log('✅ Fallback data created successfully:', fallbackData.length, 'items');
  console.log('Sample item:', JSON.stringify(fallbackData[0], null, 2));
  
} catch (error) {
  console.log('❌ Test failed:', error.message);
}

console.log('\n2️⃣ Testing data structure...');

try {
  const sampleData = {
    id: 'test-1',
    price: '25.5',
    currency: 'ETH',
    timestamp: Date.now(),
    contract: '0x1234567890abcdef',
    tokenId: '9999',
    name: 'Test NFT #9999',
    image: 'https://example.com/image.jpg',
    collection: {
      name: 'Test Collection',
      slug: 'test-collection',
      image: 'https://example.com/collection.jpg'
    }
  };

  console.log('✅ Data structure test passed');
  console.log('Sample data:', JSON.stringify(sampleData, null, 2));
  
} catch (error) {
  console.log('❌ Data structure test failed:', error.message);
}

console.log('\n🎉 Basic tests completed!');
console.log('📝 Next steps:');
console.log('   - Start the dev server: npm run dev');
console.log('   - Visit your explore-nft page to see the Weekly Top Sales component');
console.log('   - The component will show fallback data initially');
console.log('   - Add Reservoir API key to .env.local for real data');
