/**
 * eYantra Bot Control App
 * Control your Arduino bot via Bluetooth Classic
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import Slider from '@react-native-community/slider';

function App() {
  const [speed, setSpeed] = useState(50);

  const handleForward = () => {
    console.log('Forward pressed');
    // TODO: Send Bluetooth command to Arduino
  };

  const handleBackward = () => {
    console.log('Backward pressed');
    // TODO: Send Bluetooth command to Arduino
  };

  const handleLeft = () => {
    console.log('Left pressed');
    // TODO: Send Bluetooth command to Arduino
  };

  const handleRight = () => {
    console.log('Right pressed');
    // TODO: Send Bluetooth command to Arduino
  };

  const handleStop = () => {
    console.log('Stop');
    // TODO: Send Bluetooth command to Arduino
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.iconPlaceholder}>
          <Text style={styles.iconText}>🤖</Text>
        </View>
        <Text style={styles.topBarText}>eYantra 2025</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        
        {/* Control Box */}
        <View style={styles.controlBox}>
          <Text style={styles.controlTitle}>Bot Control</Text>
          
          {/* Control Buttons Grid */}
          <View style={styles.controlGrid}>
            {/* Top Row - Forward */}
            <View style={styles.controlRow}>
              <View style={styles.emptySpace} />
              <TouchableOpacity
                style={styles.controlButton}
                onPressIn={handleForward}
                onPressOut={handleStop}
                activeOpacity={0.7}>
                <Text style={styles.buttonText}>▲</Text>
                <Text style={styles.buttonLabel}>Forward</Text>
              </TouchableOpacity>
              <View style={styles.emptySpace} />
            </View>

            {/* Middle Row - Left and Right */}
            <View style={styles.controlRow}>
              <TouchableOpacity
                style={styles.controlButton}
                onPressIn={handleLeft}
                onPressOut={handleStop}
                activeOpacity={0.7}>
                <Text style={styles.buttonText}>◄</Text>
                <Text style={styles.buttonLabel}>Left</Text>
              </TouchableOpacity>
              <View style={styles.centerSpace} />
              <TouchableOpacity
                style={styles.controlButton}
                onPressIn={handleRight}
                onPressOut={handleStop}
                activeOpacity={0.7}>
                <Text style={styles.buttonText}>►</Text>
                <Text style={styles.buttonLabel}>Right</Text>
              </TouchableOpacity>
            </View>

            {/* Bottom Row - Backward */}
            <View style={styles.controlRow}>
              <View style={styles.emptySpace} />
              <TouchableOpacity
                style={styles.controlButton}
                onPressIn={handleBackward}
                onPressOut={handleStop}
                activeOpacity={0.7}>
                <Text style={styles.buttonText}>▼</Text>
                <Text style={styles.buttonLabel}>Backward</Text>
              </TouchableOpacity>
              <View style={styles.emptySpace} />
            </View>
          </View>
        </View>

        {/* Speed Control */}
        <View style={styles.speedControl}>
          <Text style={styles.speedTitle}>Speed Control</Text>
          <View style={styles.speedRow}>
            <Text style={styles.speedLabel}>0</Text>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={100}
              value={speed}
              onValueChange={setSpeed}
              minimumTrackTintColor="#0f3460"
              maximumTrackTintColor="#cccccc"
              thumbTintColor="#16213e"
            />
            <Text style={styles.speedLabel}>100</Text>
          </View>
          <Text style={styles.speedValue}>Speed: {Math.round(speed)}%</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  iconPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16213e',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 24,
  },
  topBarText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  controlBox: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  controlTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 20,
    textAlign: 'center',
  },
  controlGrid: {
    alignItems: 'center',
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  controlButton: {
    width: 90,
    height: 90,
    backgroundColor: '#16213e',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    fontSize: 32,
    color: '#ffffff',
    marginBottom: 5,
  },
  buttonLabel: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  emptySpace: {
    width: 90,
    height: 90,
    margin: 8,
  },
  centerSpace: {
    width: 90,
    height: 90,
    margin: 8,
  },
  speedControl: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  speedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 15,
    textAlign: 'center',
  },
  speedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  speedLabel: {
    fontSize: 16,
    color: '#1a1a2e',
    fontWeight: '600',
    width: 35,
    textAlign: 'center',
  },
  slider: {
    flex: 1,
    height: 40,
  },
  speedValue: {
    fontSize: 18,
    color: '#16213e',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 5,
  },
});

export default App;
