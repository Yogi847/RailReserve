
const calculateFare = (train, coachClass, passengerCount) => {
  const selectedClass = train.classes.find(
    (item) => item.classType === coachClass
  );

  if (!selectedClass) {
    throw new Error("Selected coach class is not available");
  }

  if (passengerCount < 1) {
    throw new Error("At least one passenger is required");
  }

  return selectedClass.fare * passengerCount;
};

export default calculateFare;
