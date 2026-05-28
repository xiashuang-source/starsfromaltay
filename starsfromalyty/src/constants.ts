export interface StarData {
  id: string;
  name: string;
  kazakhName: string;
  modernName: string;
  role: string;
  story: string;
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  size: number;
}

export const KAZAKH_STARS: StarData[] = [
  {
    id: "polaris",
    name: "北极星",
    kazakhName: "Temirkazyk (铁柱)",
    modernName: "Polaris",
    role: "游牧民的定盘星。它是天空的轴心，所有的星辰都围绕它旋转。牧民用它来确定方位，并将马匹‘拴’在它周围。",
    story: "在哈萨克神话中，它是支撑天空的铁柱。两匹神马（Akbozat和Kokbozat，即小熊座的两颗星）被拴在柱子上，而七只狼（大熊座）则永远在追逐它们。",
    x: 50,
    y: 20,
    size: 4
  },
  {
    id: "big-dipper",
    name: "北斗七星",
    kazakhName: "Zheti Karashy (七个守望者/七个强盗)",
    modernName: "Big Dipper",
    role: "用于计时和季节判断。哈萨克人通过北斗星斗柄的指向来决定迁徙的时间和夜晚的守望轮班。",
    story: "在不同的时代，它们的含义在变化。有时它们被视为追逐神马的七只狼，有时被视为七个守望者。它们反映了哈萨克社会结构中‘守望’与‘契约’的文化演变。",
    x: 70,
    y: 40,
    size: 3
  },
  {
    id: "pleiades",
    name: "昴星团",
    kazakhName: "Üker (乌克尔)",
    modernName: "Pleiades",
    role: "预测天气的核心。哈萨克谚语说：‘乌克尔入地，大地回暖；乌克尔升起，寒冬降临。’它是牧民判断降水和寒潮的重要依据。",
    story: "它们被视为一群受惊的绵羊。它们的聚散与哈萨克人的畜牧周期紧密相连，体现了‘天人感应’的朴素自然观。",
  /*  x: 30,
    y: 60,
    size: 2 */
    x: 25,
    y: 55,
    size: 2
  },
  {
    id: "sirius",
    name: "天狼星",
    kazakhName: "Sumbile (松比莱)",
    modernName: "Sirius",
    role: "标志着秋季的到来。当松比莱星在黎明升起时，河水开始变凉，牧民准备从夏牧场迁往秋牧场。",
    story: "它是季节转换的信使。在哈萨克文化中，它的出现意味着生命节奏的调整，是自然界不可违抗的律令。",
    x: 80,
    y: 70,
    size: 5
  },
  {
    id: "venus",
    name: "金星",
    kazakhName: "Sholpan (肖尔潘)",
    modernName: "Venus",
    role: "启明星与长庚星。引导牧民早起放牧或在黄昏归家。它是美与希望的象征。",
    story: "肖尔潘是哈萨克文学中常见的女性名字，象征着光明与纯洁。它在不同文明中命运迥异，但在哈萨克草原上，它是最亲近的伴侣。",
    x: 15,
    y: 30,
    size: 6
  }
];
