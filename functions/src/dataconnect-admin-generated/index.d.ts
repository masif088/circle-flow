import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface CreateUserData {
  user_upsert: User_Key;
}

export interface CreateUserVariables {
  id: string;
  username: string;
  email: string;
}

export interface DeleteUserData {
  user_update?: User_Key | null;
}

export interface DeleteUserVariables {
  id: string;
}

export interface GetUserByIdData {
  user?: {
    id: string;
    username: string;
    name?: string | null;
    email: string;
    role?: string | null;
    status?: string | null;
    creationDate: TimestampString;
    company?: string | null;
    address?: string | null;
    city?: string | null;
    postalCode?: string | null;
    country?: string | null;
    aboutMe?: string | null;
    profileImg?: string | null;
    posts?: string | null;
    followers?: string | null;
    following?: string | null;
    reminders?: boolean | null;
    language?: string | null;
    recentActivity?: boolean | null;
    twoFactor?: boolean | null;
    postNotifications?: boolean | null;
  } & User_Key;
}

export interface GetUserByIdVariables {
  id: string;
}

export interface ListDeletedUsersData {
  users: ({
    id: string;
    username: string;
    name?: string | null;
    email: string;
    role?: string | null;
    creationDate: TimestampString;
    status?: string | null;
  } & User_Key)[];
}

export interface ListUsersData {
  users: ({
    id: string;
    username: string;
    name?: string | null;
    email: string;
    role?: string | null;
    creationDate: TimestampString;
    status?: string | null;
  } & User_Key)[];
}

export interface RestoreUserData {
  user_update?: User_Key | null;
}

export interface RestoreUserVariables {
  id: string;
}

export interface UpdateUserData {
  user_upsert: User_Key;
}

export interface UpdateUserVariables {
  id: string;
  email: string;
  username: string;
  name?: string | null;
  company?: string | null;
  address?: string | null;
  city?: string | null;
  postalCode?: string | null;
  country?: string | null;
  aboutMe?: string | null;
  profileImg?: string | null;
  role?: string | null;
  status?: string | null;
  reminders?: boolean | null;
  language?: string | null;
  recentActivity?: boolean | null;
  twoFactor?: boolean | null;
  postNotifications?: boolean | null;
}

export interface UserReadData {
  users: ({
    id: string;
    username: string;
  } & User_Key)[];
}

export interface User_Key {
  id: string;
  __typename?: 'User_Key';
}

/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function updateUser(dc: DataConnect, vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateUser(vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteUser(dc: DataConnect, vars: DeleteUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteUser(vars: DeleteUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserData>>;

/** Generated Node Admin SDK operation action function for the 'RestoreUser' Mutation. Allow users to execute without passing in DataConnect. */
export function restoreUser(dc: DataConnect, vars: RestoreUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RestoreUserData>>;
/** Generated Node Admin SDK operation action function for the 'RestoreUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function restoreUser(vars: RestoreUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RestoreUserData>>;

/** Generated Node Admin SDK operation action function for the 'ListUsers' Query. Allow users to execute without passing in DataConnect. */
export function listUsers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListUsersData>>;
/** Generated Node Admin SDK operation action function for the 'ListUsers' Query. Allow users to pass in custom DataConnect instances. */
export function listUsers(options?: OperationOptions): Promise<ExecuteOperationResponse<ListUsersData>>;

/** Generated Node Admin SDK operation action function for the 'GetUserById' Query. Allow users to execute without passing in DataConnect. */
export function getUserById(dc: DataConnect, vars: GetUserByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetUserById' Query. Allow users to pass in custom DataConnect instances. */
export function getUserById(vars: GetUserByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListDeletedUsers' Query. Allow users to execute without passing in DataConnect. */
export function listDeletedUsers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListDeletedUsersData>>;
/** Generated Node Admin SDK operation action function for the 'ListDeletedUsers' Query. Allow users to pass in custom DataConnect instances. */
export function listDeletedUsers(options?: OperationOptions): Promise<ExecuteOperationResponse<ListDeletedUsersData>>;

/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function createUser(dc: DataConnect, vars: CreateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;
/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function createUser(vars: CreateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;

/** Generated Node Admin SDK operation action function for the 'UserRead' Query. Allow users to execute without passing in DataConnect. */
export function userRead(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<UserReadData>>;
/** Generated Node Admin SDK operation action function for the 'UserRead' Query. Allow users to pass in custom DataConnect instances. */
export function userRead(options?: OperationOptions): Promise<ExecuteOperationResponse<UserReadData>>;

