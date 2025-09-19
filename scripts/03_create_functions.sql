-- Create function to increment statistics
CREATE OR REPLACE FUNCTION increment_store_stat(
  p_store_id UUID,
  p_month_year VARCHAR(7),
  p_stat_name VARCHAR(50)
) RETURNS VOID AS $$
BEGIN
  -- Insert or update the statistic
  INSERT INTO store_statistics (store_id, month_year, views, whatsapp_clicks, phone_clicks, email_clicks, searches, favorites)
  VALUES (
    p_store_id, 
    p_month_year,
    CASE WHEN p_stat_name = 'views' THEN 1 ELSE 0 END,
    CASE WHEN p_stat_name = 'whatsapp_clicks' THEN 1 ELSE 0 END,
    CASE WHEN p_stat_name = 'phone_clicks' THEN 1 ELSE 0 END,
    CASE WHEN p_stat_name = 'email_clicks' THEN 1 ELSE 0 END,
    CASE WHEN p_stat_name = 'searches' THEN 1 ELSE 0 END,
    CASE WHEN p_stat_name = 'favorites' THEN 1 ELSE 0 END
  )
  ON CONFLICT (store_id, month_year)
  DO UPDATE SET
    views = store_statistics.views + CASE WHEN p_stat_name = 'views' THEN 1 ELSE 0 END,
    whatsapp_clicks = store_statistics.whatsapp_clicks + CASE WHEN p_stat_name = 'whatsapp_clicks' THEN 1 ELSE 0 END,
    phone_clicks = store_statistics.phone_clicks + CASE WHEN p_stat_name = 'phone_clicks' THEN 1 ELSE 0 END,
    email_clicks = store_statistics.email_clicks + CASE WHEN p_stat_name = 'email_clicks' THEN 1 ELSE 0 END,
    searches = store_statistics.searches + CASE WHEN p_stat_name = 'searches' THEN 1 ELSE 0 END,
    favorites = store_statistics.favorites + CASE WHEN p_stat_name = 'favorites' THEN 1 ELSE 0 END;
END;
$$ LANGUAGE plpgsql;
