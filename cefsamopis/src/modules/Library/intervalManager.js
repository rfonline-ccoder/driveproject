var IntervalManager = {
    list: { },
    Create(name, func, time) {
        IntervalManager.Clear(name);
        IntervalManager.list[name] = setInterval(func, time);
    },
    Clear(name) {
        if (IntervalManager.list[name] != null) {
            clearInterval(IntervalManager.list[name]);
            delete IntervalManager.list[name];
        }
    }
}