import {AxiosPromise, AxiosRequestConfig, AxiosResponse} from 'axios';
import Taro from "@tarojs/taro";

export const taroAdapter = (config: AxiosRequestConfig): AxiosPromise => {
  return new Promise((resolve, reject) => {
    const task = Taro.request({
      url: config.url || '',
      method: (config.method || 'get').toUpperCase() as any,
      data: config.data,
      header: {
        ...(config.headers || {})
      },
      timeout: config.timeout,
      responseType: (config.responseType as any) || 'text',
      success: (res: { data: any; statusCode: number; header?: Record<string, string> }) => {
        const response: AxiosResponse = {
          data: res.data,
          status: res.statusCode,
          statusText: '',
          headers: res.header || {},
          // @ts-ignore
          config,
          request: task,
        };
        resolve(response);
      },
      fail: (err: any) => {
        reject(err);
      },
    });
  });
};