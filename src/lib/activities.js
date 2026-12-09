// Kitchen Sink App · Shared · Activities
//
// Imported by the homepage and record blocks' logActivity event scripts. The packager folds this
// file into each importer at build time, and `this` here is the importing script's worker context.

const describeError = (error) =>
  typeof error === "string"
    ? error
    : (error?.message ?? (error ? JSON.stringify(error) : "unknown error"));

// Lets the user pick one of the activities they can log and resolves its id, or null when they
// cancel or there is nothing to pick. openLogActivityModal needs an activity id; a real app would
// usually know it already (from install config, say) instead of asking.
export const pickLoggableActivity = async () => {
  const [data, error] = await this.getWithErrors(
    "/activities/loggable?page_size=100",
  );

  if (error) {
    this.showToast(`Could not load activities: ${describeError(error)}`, {
      variant: "failure",
      autohide: false,
    });
    return null;
  }

  const activities = data?.results ?? [];

  if (!activities.length) {
    this.showToast("You have no activities you can log.", { variant: "alert" });
    return null;
  }

  const prompt = await this.dynamicPrompt({
    title: "Log Activity",
    size: "small",
    confirmButton: { label: "Continue", variant: "standard", color: "primary" },
    cancelButton: { label: "Cancel", variant: "text", color: "secondary" },
    content: [
      {
        type: "select",
        label: "Activity",
        key: "activity",
        required: true,
        placeholder: "Choose an activity",
        widthPercent: 100,
        options: activities.map(({ id, name }) => ({ label: name, value: id })),
      },
    ],
  });

  if (prompt.canceled) {
    return null;
  }

  return prompt.values.activity.value;
};
