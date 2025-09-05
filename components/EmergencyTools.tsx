'use client';

import { useState, useRef } from 'react';
import { Mic, MicOff, Video, VideoOff, AlertTriangle, Phone, Share2 } from 'lucide-react';
import { IconButton } from './IconButton';
import { InfoCard } from './InfoCard';

interface EmergencyToolsProps {
  language: 'en' | 'es';
  onRecordingStart: () => void;
  onRecordingStop: (recordingData: any) => void;
  onAlertSent: () => void;
}

export function EmergencyTools({ 
  language, 
  onRecordingStart, 
  onRecordingStop, 
  onAlertSent 
}: EmergencyToolsProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingType, setRecordingType] = useState<'audio' | 'video'>('audio');
  const [alertSent, setAlertSent] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startRecording = async (type: 'audio' | 'video') => {
    try {
      const constraints = type === 'video' 
        ? { video: true, audio: true }
        : { audio: true };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: BlobPart[] = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { 
          type: type === 'video' ? 'video/webm' : 'audio/webm' 
        });
        onRecordingStop({ blob, type, timestamp: new Date().toISOString() });
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingType(type);
      onRecordingStart();
      
    } catch (error) {
      console.error('Error starting recording:', error);
      alert(language === 'en' 
        ? 'Unable to access camera/microphone. Please check permissions.'
        : 'No se puede acceder a la cámara/micrófono. Verifique los permisos.'
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      setIsRecording(false);
    }
  };

  const sendAlert = async () => {
    try {
      // Import services dynamically to avoid SSR issues
      const { apiService } = await import('@/lib/services/api');
      const { locationService } = await import('@/lib/services/location');
      
      const alertMessage = language === 'en'
        ? "ALERT: I am currently in a police interaction. Location and time logged."
        : "ALERTA: Actualmente estoy en una interacción policial. Ubicación y hora registradas.";
      
      // Get current location
      const currentLocation = locationService.getCachedLocation() || await locationService.getCurrentLocation();
      
      // Demo emergency contacts
      const demoContacts = [
        { id: '1', name: 'Emergency Contact 1', phone: '+1234567890', relationship: 'Family' },
        { id: '2', name: 'Emergency Contact 2', phone: '+0987654321', relationship: 'Friend' }
      ];
      
      // Send alert via API
      const result = await apiService.sendAlert({
        userId: 'demo_user',
        location: currentLocation,
        message: alertMessage,
        contacts: demoContacts
      });
      
      setAlertSent(true);
      onAlertSent();
      
      // Show browser notification if permission granted
      if (Notification.permission === 'granted') {
        new Notification('Emergency Alert Sent', {
          body: `${alertMessage} (${result.notifications.successCount}/${result.notifications.total} contacts notified)`,
          icon: '/icon-192x192.png'
        });
      }
      
    } catch (error) {
      console.error('Error sending alert:', error);
      alert(language === 'en' 
        ? 'Failed to send emergency alert. Please try again.'
        : 'Error al enviar alerta de emergencia. Inténtelo de nuevo.'
      );
    }
  };

  return (
    <div className="space-y-6">
      <InfoCard 
        variant="warning" 
        title={language === 'en' ? 'Emergency Recording & Alert' : 'Grabación y Alerta de Emergencia'}
      >
        <p className="mb-4">
          {language === 'en'
            ? 'Use these tools during police interactions to document the encounter and alert your emergency contacts.'
            : 'Use estas herramientas durante interacciones policiales para documentar el encuentro y alertar a sus contactos de emergencia.'
          }
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <IconButton
            variant="record"
            icon={isRecording && recordingType === 'audio' ? MicOff : Mic}
            label={language === 'en' ? 'Audio Recording' : 'Grabación de Audio'}
            onClick={() => isRecording ? stopRecording() : startRecording('audio')}
            isActive={isRecording && recordingType === 'audio'}
          >
            {isRecording && recordingType === 'audio' 
              ? (language === 'en' ? 'Recording...' : 'Grabando...')
              : (language === 'en' ? 'Start Audio' : 'Iniciar Audio')
            }
          </IconButton>
          
          <IconButton
            variant="record"
            icon={isRecording && recordingType === 'video' ? VideoOff : Video}
            label={language === 'en' ? 'Video Recording' : 'Grabación de Video'}
            onClick={() => isRecording ? stopRecording() : startRecording('video')}
            isActive={isRecording && recordingType === 'video'}
          >
            {isRecording && recordingType === 'video'
              ? (language === 'en' ? 'Recording...' : 'Grabando...')
              : (language === 'en' ? 'Start Video' : 'Iniciar Video')
            }
          </IconButton>
        </div>
      </InfoCard>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          {language === 'en' ? 'Emergency Alert' : 'Alerta de Emergencia'}
        </h3>
        
        <p className="text-white text-opacity-80 mb-4">
          {language === 'en'
            ? 'Send an immediate alert to your emergency contacts with your location and situation.'
            : 'Envíe una alerta inmediata a sus contactos de emergencia con su ubicación y situación.'
          }
        </p>
        
        <IconButton
          variant="alert"
          icon={Phone}
          label={language === 'en' ? 'Send Emergency Alert' : 'Enviar Alerta de Emergencia'}
          onClick={sendAlert}
          disabled={alertSent}
        >
          {alertSent 
            ? (language === 'en' ? 'Alert Sent ✓' : 'Alerta Enviada ✓')
            : (language === 'en' ? 'Tap to Alert Contacts' : 'Toque para Alertar Contactos')
          }
        </IconButton>
        
        {alertSent && (
          <div className="mt-4 p-3 bg-green-500 bg-opacity-20 border border-green-400 rounded-lg">
            <p className="text-green-300 text-sm">
              {language === 'en'
                ? '✓ Emergency alert sent to your contacts with location and timestamp.'
                : '✓ Alerta de emergencia enviada a sus contactos con ubicación y marca de tiempo.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
