# Moralis API Migration Summary

## Overview
This document summarizes the migration from Reservoir API to Moralis API for the explore-nft section of the application.

## Changes Made

### 1. New Files Created
- `front-end/app/[lang]/explore-nft/services/moralisApi.js` - New Moralis API service
- `front-end/MORALIS_MIGRATION_SUMMARY.md` - This summary document

### 2. Files Modified
- `front-end/app/[lang]/explore-nft/hooks/useWeeklyTopSales.js` - Updated to use Moralis API
- `front-end/app/[lang]/explore-nft/components/WeeklyTopSales.jsx` - Updated price field mapping
- `front-end/env-template.txt` - Updated for Moralis API key
- `front-end/test-reservoir.js` - Updated to test Moralis API
- `front-end/test-reservoir.ps1` - Updated to test Moralis API

### 3. Files Backed Up
- `front-end/app/[lang]/explore-nft/services/reservoirApi.js` → `reservoirApi.js.backup`

### 4. Files Deleted
- `front-end/app/[lang]/explore-nft/services/reservoirApi.js` (after backup)

## Technical Changes

### API Service Changes
- **Base URL**: Changed from `https://api.reservoir.tools` to `https://deep-index.moralis.io/api/v2.2`
- **API Key Header**: Changed from custom header to `X-API-Key`
- **Endpoint Changes**:
  - Reservoir: `/sales/v2` → Moralis: `/nft/transfers`
  - Reservoir: `/tokens/v5` → Moralis: `/nft/{contract}/{tokenId}`

### Data Structure Changes
- **Price Field**: `item.floor` → `item.price` (in WeeklyTopSales component)
- **Response Format**: Updated to handle Moralis API response structure
- **Fallback Data**: Updated with new sample data structure

### Environment Variables
- **Old**: `NEXT_PUBLIC_RESERVOIR_API_KEY`
- **New**: `NEXT_PUBLIC_MORALIS_API_KEY`

## Rollback Instructions

If you need to revert to the Reservoir API:

### 1. Restore the old service
```bash
# Rename the backup back
mv front-end/app/[lang]/explore-nft/services/reservoirApi.js.backup front-end/app/[lang]/explore-nft/services/reservoirApi.js

# Remove the new service
rm front-end/app/[lang]/explore-nft/services/moralisApi.js
```

### 2. Revert the hook
```javascript
// In useWeeklyTopSales.js, change:
import moralisApi from '../services/moralisApi';
// Back to:
import reservoirApi from '../services/reservoirApi';

// And update all references from moralisApi to reservoirApi
```

### 3. Revert the component
```javascript
// In WeeklyTopSales.jsx, change:
{item.price ? `${item.price} ETH` : '—'}
// Back to:
{item.floor ? `${item.floor} ETH` : '—'}
```

### 4. Revert environment template
```bash
# Change env-template.txt back to Reservoir configuration
```

## Testing

### Test the Migration
1. **Without API Key**: The app should work with fallback data
2. **With API Key**: Add `NEXT_PUBLIC_MORALIS_API_KEY` to `.env.local`
3. **Run Tests**: Use the updated test files to verify functionality

### Test Commands
```bash
# Test fallback data
node front-end/test-reservoir.js

# Test with PowerShell
.\front-end\test-reservoir.ps1
```

## Benefits of Migration

1. **Active Service**: Moralis is actively maintained vs. Reservoir sunsetting
2. **Better Documentation**: More comprehensive API documentation
3. **Multi-chain Support**: Better support for different blockchain networks
4. **Rate Limits**: Generally more generous rate limits
5. **Future-proof**: Moralis is actively developing new features

## Potential Issues

1. **API Key Required**: Users need to get a new API key from Moralis
2. **Data Format**: Slight differences in response structure
3. **Rate Limits**: Different rate limiting policies
4. **Endpoints**: Some endpoints may have different parameters

## Next Steps

1. **Get API Key**: Sign up at https://moralis.io/ and get an API key
2. **Test Live Data**: Add the API key to `.env.local` and test live data fetching
3. **Monitor Performance**: Watch for any performance differences
4. **Update Documentation**: Update any user-facing documentation about API requirements

## Support

If issues arise:
1. Check the browser console for error messages
2. Verify the API key is correctly set in `.env.local`
3. Test the fallback data functionality
4. Check Moralis API status at their status page

