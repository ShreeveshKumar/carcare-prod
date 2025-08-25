import * as Updates from 'expo-updates';

  const checkForUpdates = async () => {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();
      }
    } catch (err) {
      console.log("Update check failed:", err);
    }
  };

export default checkForUpdates; 