import { defineStore } from 'pinia';

const TOKEN_KEY = 'MES_ADMIN_TOKEN';

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || '',
    username: localStorage.getItem('MES_ADMIN_USERNAME') || 'admin'
  }),
  getters: {
    isLogin: state => Boolean(state.token)
  },
  actions: {
    login(username: string, password: string) {
      if (!username || !password) {
        throw new Error('用户名和密码不能为空');
      }
      this.token = 'mock-token';
      this.username = username;
      localStorage.setItem(TOKEN_KEY, this.token);
      localStorage.setItem('MES_ADMIN_USERNAME', username);
    },
    logout() {
      this.token = '';
      localStorage.removeItem(TOKEN_KEY);
    }
  }
});
