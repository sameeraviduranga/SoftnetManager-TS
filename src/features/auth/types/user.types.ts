export interface UserDto {
  UserProfileDto: UserProfileDto;
  Email: string;
  Password: string;
  Roles: (string | number)[];
}

export interface UserProfileDto {
  SalutationID?: string | number | null;
  GenderID?: string | number | null;
  MaritialStatusID?: string | number | null;
  FirstName?: string | null;
  LastName?: string | null;
  Nic?: string | null;
  Dob?: string;
  UserPhoto?: Blob | File | null;
  AddressDto: AddressDto;
  PhoneNumber?: string | null;
  BranchID?: string | number | null;
  DesignationID?: string | number | null;
}

export interface AddressDto {
  ZoneID?: string | number | null;
  Line1?: string | null;
  Line2?: string | null;
  Line3?: string | null;
  LocationStatus?: string | number | null;
}
