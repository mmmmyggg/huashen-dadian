export interface Wish {
  id: number;
  text: string;
  from?: string;
}

export const presetWishes: Wish[] = [
  { id: 1, text: '愿道友道途坦荡，灵根永固，岁岁今朝，福泽绵长。', from: '玄天宗' },
  { id: 2, text: '上祝仙龄永继，下祈道心澄明。生辰之喜，天地同庆。', from: '青云阁' },
  { id: 3, text: '金丹大道已在望，且持仙盏贺芳辰。', from: '丹霞派' },
  { id: 4, text: '灵鹤衔芝来献寿，仙桃初熟庆芳辰。', from: '蓬莱岛' },
  { id: 5, text: '愿道友历劫不灭，道心愈坚。年年有今日，岁岁有今朝。', from: '剑宗' },
  { id: 6, text: '人间岁月堂堂去，惟愿仙途步步高。', from: '星衍宗' },
  { id: 7, text: '道运昌隆，仙缘日盛。生辰快乐，道心永驻。', from: '天机阁' },
  { id: 8, text: '愿道友如月之恒，如日之升。道法自然，长生久视。', from: '太虚观' },
];
