const MORALIS_API_BASE = 'https://deep-index.moralis.io/api/v2.2';
const API_KEY = process.env.NEXT_PUBLIC_MORALIS_API_KEY || '';

class MoralisApiService {
  constructor() {
    this.baseUrl = MORALIS_API_BASE;
    this.apiKey = API_KEY;
  }

  async makeRequest(endpoint, params = {}) {
    try {
      const url = new URL(`${this.baseUrl}${endpoint}`);
      
      // Add API key to headers
      const headers = {
        'X-API-Key': this.apiKey,
        'Content-Type': 'application/json'
      };

      // Add query parameters
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null) {
          url.searchParams.append(key, params[key]);
        }
      });

      console.log(`🌐 Making Moralis API request to: ${url.toString()}`);
      
      const response = await fetch(url.toString(), { headers });
      
      if (!response.ok) {
        throw new Error(`Moralis API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log(`✅ Moralis API response received for: ${endpoint}`);
      return data;
    } catch (error) {
      console.error(`❌ Moralis API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  async fetchWeeklyTopSales(limit = 3) {
    try {
      // Get current timestamp and 7 days ago
      const now = Math.floor(Date.now() / 1000);
      const oneWeekAgo = now - (7 * 24 * 60 * 60);
      
      console.log('🔄 Fetching weekly top sales from Moralis API...');
      
      // Fetch NFT transfers for the past week
      const transfersResponse = await this.makeRequest('/nft/transfers', {
        chain: 'eth', // Ethereum mainnet
        from_date: oneWeekAgo,
        to_date: now,
        limit: 100,
        order: 'desc'
      });

      if (!transfersResponse.result || transfersResponse.result.length === 0) {
        console.log('No transfers found for the past week');
        return [];
      }

      // Filter for sales and get top ones by value
      const sales = transfersResponse.result
        .filter(transfer => transfer.value && transfer.value > 0)
        .sort((a, b) => parseFloat(b.value) - parseFloat(a.value))
        .slice(0, limit);

      console.log(`Found ${sales.length} top sales`);

      // Enrich sales data with token metadata
      const enrichedSales = await Promise.all(
        sales.map(async (sale) => {
          try {
            const tokenData = await this.getTokenMetadata(
              sale.token_address,
              sale.token_id
            );

            return {
              id: sale.transaction_hash,
              price: sale.value,
              currency: 'ETH',
              timestamp: sale.block_timestamp,
              contract: sale.token_address,
              tokenId: sale.token_id,
              name: tokenData.name || `#${sale.token_id}`,
              image: tokenData.image,
              collection: {
                name: tokenData.collection?.name || 'Unknown Collection',
                slug: tokenData.collection?.slug || '',
                image: tokenData.collection?.image || ''
              },
              buyer: sale.to_address,
              seller: sale.from_address,
              saleType: 'sale'
            };
          } catch (error) {
            console.error('Error enriching sale data:', error);
            return {
              id: sale.transaction_hash,
              price: sale.value,
              currency: 'ETH',
              timestamp: sale.block_timestamp,
              contract: sale.token_address,
              tokenId: sale.token_id,
              name: `#${sale.token_id}`,
              image: '',
              collection: {
                name: 'Unknown Collection',
                slug: '',
                image: ''
              },
              buyer: sale.to_address,
              seller: sale.from_address,
              saleType: 'sale'
            };
          }
        })
      );

      return enrichedSales;
    } catch (error) {
      console.error('Error fetching weekly top sales:', error);
      return [];
    }
  }

  async getTokenMetadata(contractAddress, tokenId) {
    try {
      const metadataResponse = await this.makeRequest(`/nft/${contractAddress}/${tokenId}`, {
        chain: 'eth',
        format: 'decimal'
      });

      if (metadataResponse.metadata) {
        return {
          name: metadataResponse.metadata.name || `#${tokenId}`,
          image: metadataResponse.metadata.image || '',
          collection: {
            name: metadataResponse.metadata.collection || 'Unknown Collection',
            slug: metadataResponse.metadata.collection || '',
            image: metadataResponse.metadata.image || ''
          }
        };
      }

      return {
        name: `#${tokenId}`,
        image: '',
        collection: {
          name: 'Unknown Collection',
          slug: '',
          image: ''
        }
      };
    } catch (error) {
      console.error('Error fetching token metadata:', error);
      return {
        name: `#${tokenId}`,
        image: '',
        collection: {
          name: 'Unknown Collection',
          slug: '',
          image: ''
        }
      };
    }
  }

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
          image: 'https://i.seadn.io/gae/H8j-GoXknXzR4k-vwT5yBvtqVx1xxevI7nxwN5WPMOwzGdf0wx5Z8yctJf-7DPGg3nWJILpfn6WObOfGw9DRGmGkqC6-yS3H94s=s0'
        },
        buyer: '0x1234567890abcdef',
        seller: '0xfedcba0987654321',
        saleType: 'sale'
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
        },
        buyer: '0x1234567890abcdef',
        seller: '0xfedcba0987654321',
        saleType: 'sale'
      },
      {
        id: 'fallback-3',
        price: '28.5',
        currency: 'ETH',
        timestamp: Date.now() - 259200000,
        contract: '0xbc4ca0eda7647a8ab7c2061c2e118a18a936f13d',
        tokenId: '9999',
        name: 'Bored Ape #9999',
        image: 'https://i.seadn.io/gae/Ju9CkWtV-1Okvf45wo8UctR-M9He2PjILP0oOvxE89AyiPPGtrR3gysu1Zgy0hjd2xKIgjJJtWIc0ybj4Vd7wv8t3pxDGHoJBzDB=s0',
        collection: {
          name: 'Bored Ape Yacht Club',
          slug: 'boredapeyachtclub',
          image: 'https://i.seadn.io/gae/Ju9CkWtV-1Okvf45wo8UctR-M9He2PjILP0oOvxE89AyiPPGtrR3gysu1Zgy0hjd2xKIgjJJtWIc0ybj4Vd7wv8t3pxDGHoJBzDB=s0'
        },
        buyer: '0x1234567890abcdef',
        seller: '0xfedcba0987654321',
        saleType: 'sale'
      }
    ];
  }
}

export default new MoralisApiService();
