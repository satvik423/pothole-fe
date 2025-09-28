export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Pothole Detection on Indian Roads</h1>

      <p className="mt-4 text-lg">
        Road surface degradation, especially potholes, is one of the leading
        causes of traffic hazards, vehicle damage, and accidents in India.
        Traditional survey methods are slow, labor-intensive, and often
        inaccurate. This project demonstrates how deep learning–based object
        detection can automate pothole recognition in real-world scenarios.
      </p>

      <p className="mt-2">
        Our approach evaluates three state-of-the-art object detection models—
        <strong>YOLOv8</strong>, <strong>Faster R-CNN</strong>, and{" "}
        <strong>MobileNet SSD</strong>—on diverse Indian road conditions. The
        evaluation uses a combination of datasets, including the{" "}
        <em>Indian Pothole Dataset (IPD)</em>, <em>Pothole-600</em>, and a
        custom smartphone-captured dataset from Karnataka, Maharashtra, and
        Kerala.
      </p>

      <p className="mt-2">
        Models were compared using metrics such as Precision, Recall, F1 Score,
        mean Average Precision (mAP), and inference speed (FPS). Results show
        that
        <strong>YOLOv8</strong> provides the best trade-off between detection
        accuracy and real-time speed, making it suitable for deployment in
        vehicles and municipal monitoring systems. Faster R-CNN achieves
        slightly higher accuracy but is slower, while MobileNet SSD is efficient
        for low-resource environments but less reliable in challenging
        conditions.
      </p>

      <p className="mt-2">
        This project demonstrates the potential of AI-powered vision systems for
        <strong>
          intelligent transportation and infrastructure maintenance
        </strong>
        . With further improvements, such systems can assist governments in
        planning timely repairs, reduce accidents, and improve overall road
        safety.
      </p>

      <p className="mt-2 text-gray-600 italic">
        Future directions include expanding datasets across seasons and lighting
        conditions, detecting other road damages like cracks and rutting,
        optimizing lightweight models for edge devices, and integrating pothole
        detection with GPS/IoT for smart city infrastructure.
      </p>

      <p className="mt-4">
        ➡️ Try the{" "}
        <strong>
          <a href="/predict" className="text-blue-600 underline">
            Predict
          </a>{" "}
        </strong>{" "}
        page to upload a video or use your live camera stream and see pothole
        detection in action.
      </p>
    </div>
  );
}
