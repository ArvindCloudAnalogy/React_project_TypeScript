export type PublicUser = {
  id: string;
  email: string;
  name: string;
};

export type StoredUser = PublicUser & {
  passwordHash: string;
};

export type JwtPayload = {
  sub: string;
  email: string;
};
