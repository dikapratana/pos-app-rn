
type TabItem = {
  name: string;
  label: string;
  icon: string;
  activeIcon?: string;
};

type BottomMenuProps = {
  state: any;
  descriptors: any;
  navigation: any;
  tabs: TabItem[];
};