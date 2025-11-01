import { useState, useEffect } from 'react';
import moralisApi from '../services/moralisApi';

export const useWeeklyTopSales = (limit = 3) => {
  const [topSales, setTopSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchTopSales = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Fetching weekly top sales from Moralis API...');
      const sales = await moralisApi.fetchWeeklyTopSales(limit);
      if (sales && sales.length > 0) {
        console.log('✅ Successfully fetched top sales:', sales);
        setTopSales(sales);
        setLastUpdated(new Date());
      } else {
        console.log('⚠️ No sales found, using fallback data');
        const fallbackSales = moralisApi.getFallbackWeeklyTopSales();
        setTopSales(fallbackSales.slice(0, limit));
        setLastUpdated(new Date());
      }
    } catch (err) {
      console.error('❌ Error fetching top sales:', err);
      setError(err.message);
      console.log('🔄 Using fallback data due to API error');
      const fallbackSales = moralisApi.getFallbackWeeklyTopSales();
      setTopSales(fallbackSales.slice(0, limit));
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  const refreshData = () => {
    fetchTopSales();
  };

  useEffect(() => {
    fetchTopSales();
    const weeklyInterval = setInterval(() => {
      console.log('🔄 Weekly refresh triggered for top sales data');
      fetchTopSales();
    }, 7 * 24 * 60 * 60 * 1000); // 7 days in milliseconds
    return () => clearInterval(weeklyInterval);
  }, [limit]);

  return {
    topSales,
    loading,
    error,
    lastUpdated,
    refreshData,
    refetch: fetchTopSales
  };
};
