// Kitchen Sink App · Block · Record Block · logActivity
//
// openLogActivityModal(activityId, record?) opens Kizen's own Log Activity modal and resolves
// { canceled, activity } once it closes. On a record page the record defaults to the one on
// screen, so the modal opens with it linked and goes through the page's own flow, including its
// unsaved-changes prompt.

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
