// Kitchen Sink App · Block · Record Block · scheduleActivity
//
// openScheduleActivityModal(activityId?, record?) opens Kizen's own Schedule Activity modal and
// resolves { canceled, scheduledActivity } once it closes. With no activityId the user picks the
// activity in the modal. On a record page the record defaults to the one on screen.

const result = await this.openScheduleActivityModal();

if (result.canceled) {
  this.showToast("Schedule Activity canceled.", { variant: "alert" });
  return;
}

this.console.log(
  "Scheduled activity:",
  JSON.stringify(result.scheduledActivity),
);
