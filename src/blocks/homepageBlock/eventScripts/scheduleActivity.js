// Kitchen Sink App · Block · Homepage Block · scheduleActivity
//
// openScheduleActivityModal(activityId?, record?) opens Kizen's own Schedule Activity modal and
// resolves { canceled, scheduledActivity } once it closes. With no activityId the user picks the
// activity in the modal. Pass { entityId, objectId } as the second argument to link a record.

const result = await this.openScheduleActivityModal();

if (result.canceled) {
  this.showToast("Schedule Activity canceled.", { variant: "alert" });
  return;
}

this.console.log(
  "Scheduled activity:",
  JSON.stringify(result.scheduledActivity),
);
