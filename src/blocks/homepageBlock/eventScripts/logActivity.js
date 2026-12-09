// Kitchen Sink App · Block · Homepage Block · logActivity
//
// openLogActivityModal(activityId, record?) opens Kizen's own Log Activity modal and resolves
// { canceled, activity } once it closes. A homepage has no record, so the modal opens unlinked;
// pass { entityId, objectId } as the second argument to link one.

import { pickLoggableActivity } from "../../../lib/activities.js";

const activityId = await pickLoggableActivity();

if (!activityId) {
  return;
}

const result = await this.openLogActivityModal(activityId);

if (result.canceled) {
  this.showToast("Log Activity canceled.", { variant: "alert" });
  return;
}

this.console.log("Logged activity:", JSON.stringify(result.activity));
