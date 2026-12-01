declare module 'bcrypt' {
  const bcrypt: {
    hash(value: string, saltOrRounds: number | string): Promise<string>;
  };

  export default bcrypt;
}
