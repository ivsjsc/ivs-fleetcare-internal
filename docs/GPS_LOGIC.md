# GPS Logic

## GPS Source Types

### Basic Plan
- **source_type**: `DRIVER_PHONE`
- GPS data comes from driver's mobile phone
- Uses phone GPS/location services
- Lower accuracy compared to dedicated GPS devices
- Dependent on phone battery and app usage

### Pro Plan
- **source_type**: `VEHICLE_GPS_DEVICE`
- GPS data comes from dedicated GPS device installed on vehicle
- Higher accuracy and reliability
- Continuous tracking regardless of driver phone status
- Better for fleet management and real-time monitoring

## Signal Status

### ONLINE
- Device is actively transmitting data
- Last data received within expected time window
- Normal operation status

### DELAYED
- Device is transmitting but with delays
- Last data received outside expected time window but within acceptable threshold
- May indicate connectivity issues or device malfunction

### LOST_SIGNAL
- Device has stopped transmitting
- No data received for extended period
- Requires investigation (device failure, power issue, or removal)

### NO_DATA
- No GPS data available for the vehicle
- Could be new vehicle without GPS setup
- Device not configured or activated
