import * as Application from 'expo-application';

const getVersion = () => {
    const userFacingVersion = Application.nativeApplicationVersion;

    const buildVersion = Application.nativeBuildVersion;

    const appmetaData = {
        version: userFacingVersion,
        buildno: buildVersion
    }

    return appmetaData;

}

export default getVersion;
