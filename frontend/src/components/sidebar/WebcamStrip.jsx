import Webcam from 'react-webcam'
export default function WebcamStrip({webcamRef}){
  return <div>
    <p className="section-label">Webcam</p>
    <div className="rounded-lg overflow-hidden border border-border bg-gray-900 aspect-video">
      <Webcam ref={webcamRef} screenshotFormat="image/jpeg" screenshotQuality={0.6} mirrored className="w-full h-full object-cover" videoConstraints={{facingMode:'user',width:320,height:240}}/>
    </div>
  </div>
}
