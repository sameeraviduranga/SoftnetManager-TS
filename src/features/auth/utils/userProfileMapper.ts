interface UserProfileMapperInput {
    UserProfile?: {
        SalutationID?: string | number | null;
        GenderID?: string | number | null;
        MaritialStatusID?: string | number | null;
        BranchID?: string | number | null;
        DesignationID?: string | number | null;

        FirstName?: string | null;
        LastName?: string | null;
        PhoneNumber?: string | null;
        Nic?: string | null;
        Dob?: string | null;

        Address?: {
            ZoneID?: string | number | null;
            Line1?: string | null;
            Line2?: string | null;
            Line3?: string | null;
            LocationStatus?: string | number | null;
        } | null;
    } | null;
}

interface UserProfileFormValues {
    SalutationID: string | number | null;
    GenderID: string | number | null;
    MaritialStatusID: string | number | null;
    BranchID: string | number | null;
    DesignationID: string | number | null;

    FirstName: string;
    LastName: string;

    AddressDto: {
        ZoneID: string | number | null;
        Line1: string;
        Line2: string;
        Line3: string;
        LocationStatus: string | number | null;
    };

    PhoneNumber: string;
    Nic: string;
    Dob: string | null;
}


export const mapUserToFormValues = (data: UserProfileMapperInput|null|undefined): UserProfileFormValues => {
    const userProfile = data?.UserProfile || {};
    return {

        SalutationID: userProfile.SalutationID || null,
        GenderID: userProfile.GenderID || null,
        MaritialStatusID: userProfile.MaritialStatusID || null,
        BranchID: userProfile.BranchID || null,
        DesignationID: userProfile.DesignationID || null,
        FirstName: userProfile.FirstName || '',
        LastName: userProfile.LastName || '',
        AddressDto: {
            ZoneID: userProfile.Address?.ZoneID || null,
            Line1: userProfile.Address?.Line1 || '',
            Line2: userProfile.Address?.Line2 || '',
            Line3: userProfile.Address?.Line3 || '',
            LocationStatus: userProfile.Address?.LocationStatus || null
        },
        PhoneNumber: userProfile.PhoneNumber || '',
        Nic: userProfile.Nic || '',
        Dob: userProfile.Dob || null,

    }
}

