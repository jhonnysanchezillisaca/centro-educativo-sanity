export const notificationSchema = {
    name: 'notification',
    type: 'document',
    title: 'Notification',
    fields: [
      {
        name: 'content',
        title: 'Content',
        type: 'string',
      },
      {
       name: 'url',
       title: 'Url',
       type: 'url'   
      }
    ]
}