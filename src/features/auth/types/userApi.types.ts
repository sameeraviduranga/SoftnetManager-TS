export interface AvailabilityDto {
  IsAvailable: boolean;
}

export interface LookupItemDto {
  Id: number;
  Name: string;
}

export interface UserLookupDataDto {
  Salutations: LookupItemDto[];
  Genders: LookupItemDto[];
  MaritialStatus: LookupItemDto[];
  Branches: LookupItemDto[];
  Designations: LookupItemDto[];
  Roles: LookupItemDto[];
}

export interface UserResponseDto {
  Id: number;
  UserProfile: UserProfileResponseDto;
  Email: string;
  UserRoles: string[];
}

export interface UserProfileResponseDto {
  Salutation: string;
  Gender: string;
  MaritialStatus: string;
  Address: AddressResponseDto;
  Branch: string;
  Designation: string;
  FirstName: string;
  Lastname: string | null;
  PhoneNumber: string;
  Nic: string;
  Dob: string;
  ProfileImageUrl: string | null;
  IsActive: boolean;
}

export interface AddressResponseDto {
  Line1: string;
  Line2: string;
  Line3: string;
  ZoneName: string | null;
  Location: string;
}
