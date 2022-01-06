export const specialCharacter =
  "[`~!#$^&*()=|{}':;',\\[\\].<>/?~！#￥……&*（）——|{}【】‘；：”“'。，、？]‘'";

export const specialCharacterPattern = new RegExp(
  "[`~!@#$^&*()=|{}':;',\\[\\].<>《》/?~！@#￥……&*（）——|{}【】‘；：”“'。，、？ ]",
);

export const isIncludeSpecialCharacter = (characters: string) => {
  if (specialCharacterPattern.test(characters)) {
    return true;
  }
  return false;
};
