OC.L10N.register(
    "auto_groups",
    {
    "Group \"%1$s\" is used in the Auto Groups App and cannot be deleted." : "Группа «%1$s» не может быть удалена, так как используется в приложении «Автогруппы».",
    "Auto Groups" : "Автогруппы",
    "Automatically add all users to these groups." : "Автоматически добавлять всех пользователей в эти группы.",
    "Override Groups" : "Переопределяющие группы",
    "Users which are member of at least one of these groups are removed from the auto groups. This is also the case if the user is added to one of these groups after creation, i.e., membership in the override groups is checked after each group modification." : "Пользователи, входящие хотя бы в одну из этих групп, исключаются из автогрупп. Это относится и к случаю, когда пользователя добавили в одну из этих групп уже после создания: членство в переопределяющих группах проверяется после каждого изменения групп.",
    "Set Auto Group membership on user creation." : "При создании пользователя включать его в автогруппу",
    "If checked, Auto Group membership will be enforced on user creation." : "Если отмечено, при создании пользователь будет добавлен в автогруппу.",
    "Check Auto Group membership on modification of a user's groups." : "Проверять членство в автогруппах при изменении групп пользователя.",
    "If checked, Auto Group membership will be re-enforced for a user account every time it is added to or removed from a group." : "Если отмечено, членство в автогруппах будет заново применяться к учётной записи каждый раз, когда её добавляют в группу или удаляют из группы.",
    "Check for correct Auto Group membership on every login." : "Проверять принадлежность пользователя автогруппе при каждом входе в систему",
    "Enable this setting to enforce proper Auto Group membership on every successful login. This is useful if either users are not created in Nextcloud (e.g., with external user backends) or to enforce correct group membership for all users when the Auto Groups / Override Groups have changed." : "Включите, чтобы членство в автогруппах проверялось и исправлялось при каждом успешном входе. Это полезно, если пользователи создаются не в Nextcloud (например, во внешних бэкендах пользователей) или если нужно привести членство всех пользователей в соответствие после изменения автогрупп и переопределяющих групп.",
    "Automatically adds all users to one or multiple specified groups." : "Автоматически добавляет всех пользователей в одну или несколько указанных групп."
},
"nplurals=4; plural=(n%10==1 && n%100!=11 ? 0 : n%10>=2 && n%10<=4 && (n%100<12 || n%100>14) ? 1 : n%10==0 || (n%10>=5 && n%10<=9) || (n%100>=11 && n%100<=14)? 2 : 3);");
