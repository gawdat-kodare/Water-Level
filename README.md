# Water Level Monitoring System

A smart water level telemetry solution that links an ultrasonic sensor with an ESP32 microcontroller to monitor liquid levels in real-time through an interactive React dashboard.

## Note on Live Access

This dashboard communicates directly with the ESP32 over the local network (LAN), so live sensor readings are only available when your device and the ESP32 are connected to the same network. The screenshots and setup photos below show the system running live with real sensor data.

## Hardware Setup



![Circuit Prototype](./circuit.jpg)



## Application Screenshots

<p align="center">
  <img src="./app-low-level.jpg" width="30%" alt="Low Water Level" />
  <img src="./app-half-level.jpg" width="30%" alt="Half Water Level" />
  <img src="./app-full-level.jpg" width="30%" alt="Full Water Level" />
</p>

## Live Demo (Optional)

You can view the dashboard UI here: [gawdat-kodare-water-level.netlify.app](https://gawdat-kodare-water-level.netlify.app)

Note: since the ESP32 only broadcasts on the local network, the live version won't show real sensor readings unless your device is connected to the same network as the ESP32. The screenshots above show the dashboard with live data.</p>
