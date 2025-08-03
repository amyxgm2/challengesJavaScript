function exercise(exerciseName) {
    const activity = exerciseName;
    function displayActivity() {
        console.log("Today's exercise: " + activity);
    }
    return displayActivity;
}